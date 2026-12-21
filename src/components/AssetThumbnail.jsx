import React from 'react';
import { Package } from 'lucide-react';

const CATEGORY_THUMBNAILS = {
  'Üretim Makinesi': '/envantrack/assets/thumbnails/production.svg',
  'Araç & Ekipman': '/envantrack/assets/thumbnails/vehicle.svg',
  'Elektrik & Enerji': '/envantrack/assets/thumbnails/power.svg',
  'Sağlık & Medikal': '/envantrack/assets/thumbnails/medical.svg',
  'Depo & Lojistik': '/envantrack/assets/thumbnails/logistics.svg',
  'Ağ & IT': '/envantrack/assets/thumbnails/it.svg',
  'Diğer': '/envantrack/assets/thumbnails/other.svg'
};

export default function AssetThumbnail({ asset, className = 'h-12 w-12', imgClassName = 'object-cover' }) {
  const [failed, setFailed] = React.useState(false);
  const src = asset?.foto || CATEGORY_THUMBNAILS[asset?.kategori] || CATEGORY_THUMBNAILS['Diğer'];

  if (!src || failed) {
    return (
      <span className={`${className} inline-flex items-center justify-center rounded-xl border border-zinc-200 bg-zinc-100 text-zinc-500`}>
        <Package className="h-1/2 w-1/2" />
      </span>
    );
  }

  return (
    <img
      src={src}
      alt={`${asset?.ad || 'Varlık'} görseli`}
      className={`${className} rounded-xl border border-zinc-200 bg-zinc-100 ${imgClassName}`}
      onError={() => setFailed(true)}
    />
  );
}
