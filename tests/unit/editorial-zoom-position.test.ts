import {describe,it,expect} from 'vitest';
import {editorialZoomInsets} from '../../lib/editorial/zoom-position';

describe('editorial zoom anchor',()=>{
 it('anchors a portrait inside a wide landscape frame',()=>{
  expect(editorialZoomInsets({width:640,height:480},{left:0,top:0,width:640,height:480},{width:900,height:1200},'contain','50% 50%')).toEqual({right:156,bottom:16});
 });
 it('anchors a landscape inside a tall frame with an off-centre focal point',()=>{
  expect(editorialZoomInsets({width:400,height:600},{left:0,top:0,width:400,height:600},{width:800,height:400},'contain','50% 75%')).toEqual({right:16,bottom:116});
 });
 it('keeps the existing inset when cover fills the image box',()=>{
  expect(editorialZoomInsets({width:640,height:480},{left:20,top:10,width:600,height:440},{width:900,height:1200},'cover','50% 50%')).toEqual({right:36,bottom:46});
 });
 it('centres the hit target in a very narrow contained image',()=>{
  const result=editorialZoomInsets({width:400,height:400},{left:0,top:0,width:400,height:400},{width:100,height:1000},'contain','50% 50%');
  expect(result.right).toBe(176);
 });
});
