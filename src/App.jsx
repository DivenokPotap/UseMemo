import { useState, useMemo } from 'react'
import './App.css'

function App() {
  const [query, setQuery] = useState('');
  const pictures = [
    { id: 1, name: "Кіт", image: "https://domkohouse.com.ua/content/uploads/images/kotik-10.jpg" },
    { id: 2, name: "Кіт", image: "https://upload.wikimedia.org/wikipedia/commons/0/0e/Felis_silvestris_silvestris.jpg" },
    { id: 3, name: "Кіт", image: "https://zoocomplex.com.ua/image/catalog/blog/article-id-532/article-id-532-01.webp" },
  
    { id: 4, name: "Пес", image: "https://upload.wikimedia.org/wikipedia/commons/9/96/Buck_The_GSD.jpg?utm_source=uk.wikiquote.org&utm_campaign=index&utm_content=original" },
    { id: 5, name: "Пес", image: "https://zoobonus.ua/storage/breeds/images/big/TN6rAQ652QyewHz9HAXANxl17pJBSDAyMtz7SALs.jpg" },
    { id: 6, name: "Пес", image: "https://imglife.pravda.com.ua/life/images/doc/7/a/111161/7ae50f2ff5a1e39a2d1aa4125d16d415.jpeg" },
  
    { id: 7, name: "Птах", image: "https://d25bxi3v5ifga8.cloudfront.net/uploads/base64img/20210506/0e83b7d09825a1485895ddd014349fdc.jpeg" },
    { id: 8, name: "Птах", image: "https://f.chernihivregion.travel/article/481/Ix6pw.jpeg" },
    { id: 9, name: "Птах", image: "https://pernatidruzi.org.ua/pictures/syvp/1.jpg" },
  
    { id: 10, name: "Риба", image: "https://teren.in.ua/uploads/media/72/1f/721f60a09ee6f2ffe2e5654f91ce968a_orig.jpg" },
    { id: 11, name: "Риба", image: "https://7dniv.rv.ua/wp-content/uploads/2023/10/ie-ryba.jpeg" },
    { id: 12, name: "Риба", image: "https://upload.wikimedia.org/wikipedia/commons/a/a7/Amphiprion_ocellaris_%281%29.jpg" }
  ];

  const filtered=useMemo(() =>{
    console.log('Фільтруємо...');
    return pictures.filter(picture=>picture.name.toLowerCase().includes(query.toLowerCase()))
  }, [query])

  return (
    <>
     <input type="text" value={query} onChange={(e)=> setQuery(e.target.value)} placeholder='Напишіть назву картинки' />
     {filtered.map(picture =>{
        return <div key={picture.id}><img className='IMG' src={picture.image} alt={picture.name} /></div>
      })}
    </>
  )
}

export default App
