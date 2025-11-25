import React, { useState } from 'react';
import './App.css';
import FrontPageContainer from './components/FrontPageContainer';
import AboutUs from './components/AboutUs';
import Catalog from './components/Catalog';
import Footer from './components/Footer';
import BackToTopButton from './components/BackToTopButton'; 
import useSmoothScroll from './hooks/scroll';



import tulips1 from './img/tulips1.jpg';
import tulips2 from './img/tulips2.jpg';
import tulips3 from './img/tulips3.jpg';
import roses1 from './img/roses1.jpg';
import roses2 from './img/roses2.jpg';
import roses3 from './img/roses3.jpg';
import pions1 from './img/pions1.jpg';
import pions2 from './img/pions2.jpg';
import alstromeria from './img/alstromeria.jpg';
import hydrangeas1 from './img/hydrangeas1.jpg';
import hydrangeas2 from './img/hydrangeas2.jpg';
import chrysanthemums from './img/chrysanthemums.jpg';
import bouquet1 from './img/bouquet1.jpg';
import bouquet2 from './img/bouquet2.jpg';
import bouquet3 from './img/bouquet3.jpg';


const products = [
  {
    title: "Букет тюльпанов Любовь с первого взгляда ",        
    description: "Состав: тюльпаны, нарциссы",        
    buttonText: "Заказать",        
    price: "60руб.",        
    img: tulips1,


},
{
    title: "Букет тюльпанов Весеннее дыхание",
    description: "Состав: тюльпаны, гипсофиллы",
    buttonText: "Заказать",
    price: "45руб.",
    img: tulips2,

},
{
    title: "Букет тюльпанов Минималисткая красота",
    description: "Состав: тюльпаны",
    buttonText: "Заказать",
    price: "65руб.",
    img: tulips3,

},
{
    title: "Букет роз Нежноcть",
    description: "Состав: розы кустовые, розы пионовидные,хлопок",
    buttonText: "Заказать",
    price: "60руб.",
    img: roses1,

},
{
    title: "Букет роз Вечная классика",
    description: "Состав: розы, самшит",
    buttonText: "Заказать",
    price: "50руб.",
    img: roses2,

},
{
    title: "Букет роз Гармония",
    description: "Состав: розы, гипсофила, самшит",
    buttonText: "Заказать",
    price: "65руб.",
    img:roses3,

},
{
    title: "Букет пионов Ароматная сказка",
    description: "Состав: пионы",
    buttonText: "Заказать",
    price: "115руб.",
    img: pions1,

},
{
    title: "Букет пионов Пионовый сон",
    description: "Состав: пионы, самшит",
    buttonText: "Заказать",
    price: "100руб.",
    img: pions2,

},
{
    title: "Букет альстромерий Танец цветов",
    description: "Состав: альстромерии",
    buttonText: "Заказать",
    price: "70руб.",
    img: alstromeria,

},
{
    title: "Букет гортензий Цветочный шарм",
    description: "Состав: гортензии 3-х цветов",
    buttonText: "Заказать",
    price: "85руб.",
    img: hydrangeas1,

},
{
    title: "Букет гортензий Нежный румянец",
    description: "Состав: гортензия, самшит",
    buttonText: "Заказать",
    price: "55руб.",
    img: hydrangeas2,

},
{
    title: "Букет хризантем Тайна осени",
    description: "Состав: хризантемы, кустовые розы",
    buttonText: "Заказать",
    price: "85руб.",
    img: chrysanthemums,

},
{
    title: "Сборный букет Сказка о цветах",
    description: "Состав: одноголавые розы, кустовые розы, гипсофилы, эустома, самшит",
    buttonText: "Заказать",
    price: "115руб.",
    img: bouquet1,

},
{
    title: "Сборный букет Феерия природы",
    description: "Состав: одноголавые розы, орхидея, гортензия, эустома, астра",
    buttonText: "Заказать",
    price: "95руб.",
    img: bouquet2,

},
{
    title: "Сборный букет Секрет весны",
    description: "Состав: французская розы, кустовые розы, эустома, самшит",
    buttonText: "Заказать",
    price: "120руб.",
    img: bouquet3,

},
];


function App() {
    const [searchTerm, setSearchTerm] = useState("");
    const [filteredProducts, setFilteredProducts] = useState(products);
  
    // Функция поиска
    const handleSearch = () => {
      const trimmedSearchTerm = searchTerm.trim().toLowerCase();
  
      // Если поле пустое — выводим ВСЕ товары
      if (!trimmedSearchTerm) {
        setFilteredProducts(products); // Восстанавливаем полный список
      } else {
        // Ищем совпадения по названиям и описаниям
        const results = products.filter(product =>
          product.title.toLowerCase().includes(trimmedSearchTerm) ||
          product.description.toLowerCase().includes(trimmedSearchTerm)
        );
        setFilteredProducts(results); // Применяем фильтрацию
      }
    };
  
    // Основной обработчик отправки формы поиска
    const onSearchSubmit = () => {
      handleSearch();           // Производим фильтрацию
      scrollToCatalog();        // Прокручиваем страницу к каталогу
      setSearchTerm("");        // Только после фильтрации очищаем поле поиска
    };
  
    // Функция прокрутки
    const scrollToCatalog = () => {
      const catalogSection = document.querySelector("#shop-item");
      catalogSection.scrollIntoView({ behavior: 'smooth' });
    };
  
    useSmoothScroll();
  
    return (
      <>
        <FrontPageContainer
          onSearchChange={setSearchTerm}
          onSearchSubmit={onSearchSubmit}
        />
        <AboutUs />
        <Catalog products={filteredProducts} />
        <Footer />
        <BackToTopButton />
      </>
    );
  }
  
  export default App;