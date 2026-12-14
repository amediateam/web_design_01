import {isApprovedMedia} from '@/utils/media-contract.mjs';
// A gallery button must not contain a second interactive video control or a figure.
export function MediaThumbnail({item,ratio=1.5}){const valid=isApprovedMedia(item);return <span className="media-thumbnail" style={{aspectRatio:String(valid?item.ratio:ratio)}}>{valid&&item.kind==='image'?<img src={item.src} alt="" loading="lazy" decoding="async"/>:<span className="media-missing" aria-hidden="true"><span className="media-mark">{valid?'▶':'◇'}</span><span>{valid?'Open video':'Project preview pending'}</span></span>}</span>;}
