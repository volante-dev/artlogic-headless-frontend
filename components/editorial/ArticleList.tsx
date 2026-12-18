"use client";

import {useCallback,useEffect,useRef,useState,type MouseEvent} from "react";
import {useClientComponents} from "../../clients/ClientComponentsProvider";
import {articleKindDescriptors} from "../../lib/editorial/article-kind";
import {EditorialReadError,readEditorialFilters,readEditorialPage} from "../../lib/editorial/browser";
import {useEditorialExecution} from "../../lib/editorial/execution";
import {editorialQueryString,type EditorialQuery} from "../../lib/editorial/query";
import type {ArticleCardData,ArticleFilters,ArticleKind,ArticlePage} from "../../lib/editorial/types";
import {beginAutomaticScroll} from "../../lib/header/scroll-intent";
import {localizedPath} from "../../lib/i18n/routes";
import {useSiteContent} from "../SiteContentProvider";
import {useSiteLocale} from "../SiteLocaleBoundary";
import {LoadingIndicator} from "../SiteLoading";
import {Typography} from "../ui/Typography";
import {ArticleTermFilter,SearchIcon} from "./ArticleTermFilter";
import styles from "./ArticleList.module.css";

export type ArticleListProps = {
  kind:ArticleKind;
  initialPage:ArticlePage|null;
  initialFilters:ArticleFilters|null;
  initialQuery:EditorialQuery;
  initialError?:string;
};

type LoadMode = "replace"|"append";
type ListState = {
  query:EditorialQuery;
  page:ArticlePage|null;
  items:ArticleCardData[];
  filters:ArticleFilters|null;
  loading?:LoadMode;
  error?:{mode:LoadMode;code:string};
};

export function ArticleList(props:ArticleListProps){
  const {locale}=useSiteContent();
  const translation=useSiteLocale()?.translation;
  const translated=translation?.editorialPage;
  const page=translated??props.initialPage;
  const query=translated
    ? translation.editorialQuery??{...props.initialQuery,page:translated.page,catalogRevision:translated.catalogRevision}
    : props.initialQuery;
  const error=translated?undefined:props.initialError;
  const key=JSON.stringify([props.kind,locale,editorialQueryString(query),page?.catalogRevision,error]);
  return <ArticleListView key={key} kind={props.kind} initialPage={page} initialQuery={query}
    initialFilters={translation?.editorialFilters??props.initialFilters} initialError={error}/>;
}

function ArticleListView({kind,initialPage,initialFilters,initialQuery,initialError}:ArticleListProps){
  const mode=useEditorialExecution();
  const {locale,defaultLocale,messages:m}=useSiteContent();
  const {ArticleCard:Card}=useClientComponents();
  const {section,titleKey}=articleKindDescriptors[kind];
  const path=localizedPath("/"+section,locale,defaultLocale);
  const host=useRef<HTMLElement>(null);
  const cards=useRef<HTMLUListElement>(null);
  const continuation=useRef<HTMLDivElement>(null);
  const controller=useRef<AbortController|null>(null);
  const focusIndex=useRef<number|null>(null);
  const [state,setState]=useState<ListState>(()=>({
    query:initialQuery,page:initialPage,items:initialPage?.items??[],filters:initialFilters,
    error:initialError?{mode:"replace",code:initialError}:undefined,
  }));
  const [q,setQ]=useState(initialQuery.q??"");
  const [filtersOpen,setFiltersOpen]=useState(false);
  const {query,page,items,filters,loading,error}=state;
  const hasMore=!!page&&page.page*page.pageSize<page.total&&error?.mode!=="replace"&&loading!=="replace";

  useEffect(()=>()=>{controller.current?.abort();},[]);
  useEffect(()=>{
    if(focusIndex.current===null)return;
    const link=cards.current?.children[focusIndex.current]?.querySelector("a");
    focusIndex.current=null;
    link?.focus();
  },[items]);

  const load=useCallback(async(next:EditorialQuery,operation:LoadMode,focusNewItems=false)=>{
    if(mode==="inert"||operation==="append"&&controller.current)return;
    controller.current?.abort();
    const request=new AbortController();
    controller.current=request;
    const signal=AbortSignal.any([request.signal,AbortSignal.timeout(20000)]);
    setState({...state,query:operation==="replace"?next:query,loading:operation,error:undefined});
    try{
      const [value,nextFilters]=await Promise.all([
        readEditorialPage(kind,locale,next,signal),
        operation==="replace"?readEditorialFilters(kind,locale,new URLSearchParams(),signal):filters,
      ]);
      if(request.signal.aborted)return;
      if(operation==="append"){
        if(!page||value.page!==next.page||value.pageSize!==page.pageSize||
            value.catalogRevision!==page.catalogRevision||value.total!==page.total||!value.items.length){
          throw new EditorialReadError(409,"catalog_changed");
        }
        const seen=new Set(items.map(item=>item.id));
        const added=value.items.filter(item=>{
          if(seen.has(item.id))return false;
          seen.add(item.id);
          return true;
        });
        if(focusNewItems&&added.length)focusIndex.current=items.length;
        setState({query,page:value,items:[...items,...added],filters:nextFilters});
        return;
      }
      const accepted={...next,catalogRevision:value.catalogRevision};
      setState({query:accepted,page:value,items:value.items,filters:nextFilters});
      const search=editorialQueryString(accepted);
      history.replaceState(history.state,"",location.pathname+(search?"?"+search:""));
      window.dispatchEvent(new Event("editorial-query-change"));
      const release=beginAutomaticScroll("editorial-query","reset-destination");
      try{host.current?.scrollIntoView({block:"start",behavior:"instant"});}finally{release();}
    }catch(cause){
      if(!request.signal.aborted){
        const code=cause instanceof EditorialReadError?cause.code:"service_unavailable";
        setState({...state,query:operation==="replace"?next:query,loading:undefined,error:{mode:operation,code}});
      }
    }finally{
      if(controller.current===request)controller.current=null;
    }
  },[mode,state,query,kind,locale,filters,page,items]);

  const loadMore=useCallback((focusNewItems=false)=>{
    if(!page||!hasMore||loading)return;
    void load({...query,page:page.page+1,catalogRevision:page.catalogRevision},"append",focusNewItems);
  },[page,hasMore,loading,load,query]);

  useEffect(()=>{
    const sentinel=continuation.current;
    if(mode==="inert"||!sentinel||!hasMore||loading||error||typeof IntersectionObserver==="undefined")return;
    const observer=new IntersectionObserver(entries=>{
      if(!entries.some(entry=>entry.isIntersecting))return;
      observer.disconnect();
      loadMore();
    },{rootMargin:"600px 0px"});
    observer.observe(sentinel);
    return()=>observer.disconnect();
  },[mode,hasMore,loading,error,loadMore]);

  const selection=query.termIds??[];
  const toggle=(id:string)=>void load({
    ...query,page:1,catalogRevision:undefined,
    termIds:selection.includes(id)?selection.filter(value=>value!==id):[...selection,id],
  },"replace");
  const pageHref=(number:number)=>{
    const search=editorialQueryString({...query,page:number,catalogRevision:undefined});
    return path+(search?"?"+search:"");
  };
  const handleContinuation=(event:MouseEvent<HTMLAnchorElement>)=>{
    if(event.button!==0||event.metaKey||event.ctrlKey||event.shiftKey||event.altKey)return;
    event.preventDefault();
    if(loading)return;
    if(error?.code==="catalog_changed"){
      void load({...query,page:1,catalogRevision:undefined},"replace");
    }else{
      loadMore(event.detail===0);
    }
  };

  return <section ref={host} className={styles.list} aria-label={m[titleKey]}>
    <header className={styles.heading}>
      <Typography component="h1" variant="h1" className={styles.title}>{m[titleKey]}</Typography>
      <form className={styles.search} role="search" onSubmit={event=>{
        event.preventDefault();
        void load({...query,q,page:1,catalogRevision:undefined},"replace");
      }}>
        <label className={styles.srOnly} htmlFor={"editorial-search-"+kind}>{m["editorial.search"]}</label>
        <input id={"editorial-search-"+kind} value={q} placeholder={m["editorial.search"]} maxLength={160} onChange={event=>setQ(event.target.value)}/>
        <button type="submit" aria-label={m["editorial.search"]}><SearchIcon/></button>
      </form>
    </header>
    {Boolean(filters?.terms.length||filters?.vocabularies.length)&&<div className={styles.filterBar}>
      {filters?.terms.slice(0,8).map(term=><button type="button" key={term.id} aria-pressed={selection.includes(term.id)} onClick={()=>toggle(term.id)}>{term.label}</button>)}
      {!!filters?.vocabularies.length&&<details className={styles.filters} onToggle={event=>setFiltersOpen(event.currentTarget.open)}>
        <summary>{m["editorial.filters"]}{selection.length>0?" ("+selection.length+")":""}</summary>
        <div className={styles.filterPanel}>{filtersOpen&&filters.vocabularies.map(vocabulary=>
          <ArticleTermFilter key={locale+vocabulary.id} kind={kind} vocabulary={vocabulary}
            initialTerms={filters.terms.filter(term=>term.vocabularyId===vocabulary.id)} selected={selection} onChange={toggle}/>)}</div>
      </details>}
    </div>}
    {error?.mode==="replace"&&<div className={styles.error} role="alert">
      <p>{m["editorial.loadError"]}</p>
      <button type="button" onClick={()=>void load({...query,page:error.code==="catalog_changed"?1:query.page,catalogRevision:undefined},"replace")}>{m["editorial.retry"]}</button>
    </div>}
    {loading==="replace"?<div className={styles.loading} role="progressbar" aria-label={m[titleKey]}>
      <span className={styles.loader} aria-hidden="true"><LoadingIndicator decorative/></span>
    </div>:items.length?<ul ref={cards} className={styles.cards}>{items.map((article,index)=>
      <Card key={article.id} article={article} variant={index===0?"lead":"standard"}/>)}</ul>:!error&&<div className={styles.empty}>
      <Typography>{m["editorial.noResults"]}</Typography>
      {(q||selection.length>0)&&<button type="button" onClick={()=>{setQ("");void load({page:1,pageSize:query.pageSize},"replace");}}>{m["editorial.resetSearch"]}</button>}
    </div>}
    {page&&loading!=="replace"&&error?.mode!=="replace"&&(query.page>1||hasMore)&&
      <nav className={styles.pagination} aria-label={m["editorial.page"]}>
        {query.page>1&&<a href={pageHref(query.page-1)}>{m["editorial.previousPage"]}</a>}
        {hasMore&&<div ref={continuation} className={styles.continuation} aria-busy={loading==="append"}>
          {error?.mode==="append"&&<p role="status">{m["editorial.loadError"]}</p>}
          {loading==="append"&&<LoadingIndicator compact/>}
          <a href={pageHref(error?.code==="catalog_changed"?1:page.page+1)} onClick={handleContinuation} aria-disabled={loading==="append"||undefined}>
            {m[error?"editorial.retry":"catalog.next"]}
          </a>
        </div>}
      </nav>}
  </section>;
}
