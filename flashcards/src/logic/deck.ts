/*
THE FUNCTIONALITY

SCALABLE CARDS
SHUFFLING CARDS(NO REPEATS)
*/
import { ImageSourcePropType } from "react-native";

export type FlashCard={
    name?:string;
    front:Front;
    back:string;
}

export type Front={
    image?: ImageSourcePropType;
    question:string;
}

export type Deck={
    id:string;
    title:string;
    cover:ImageSourcePropType;
    cards:FlashCard[];
}

export function shuffleDeck(deck:FlashCard[]) :FlashCard[]{
const shuffledCards = [...deck];
    for (let i=shuffledCards.length-1; i>0; i--) {
        const j = Math.floor(Math.random()*(i+1));
        const temp: FlashCard = shuffledCards[i];
        shuffledCards[i] = shuffledCards[j];
        shuffledCards[j] = temp;
    }
    return shuffledCards;
}

export function findDeck(deckId: string | undefined): Deck | undefined {
    return decks.find((deck) => deck.id === deckId);
}

export function clampPosition(position: number, cardCount: number): number {
    if (!Number.isFinite(position)) {
        return 0;
    }
    return Math.min(Math.max(Math.floor(position), 0), cardCount - 1);
}

// EDIT THE DECKS FURTHER HERE
export const decks:Deck[]=[
    {
        id:"deck-1",
        title:"Hayvanlar",
        cover:require("../images/WhatsApp Unknown 2026-12-03 at 15.48.20/Kelaynak.jpeg"),
        cards:[
            {
                front:{
                    question:"Nerde yaşar? Neden tehlikede? Nasıl koruyabiliriz?",
                        image:require("../images/WhatsApp Unknown 2026-12-03 at 15.48.20/Cava gergedanı.jpeg"),
                },
                name:"Cava gergedanı",
                back:"Endonezya'daki Cava Adası'nda, sulak ve sık ormanlarda bulunur. Boynuzu için yapılan kaçak avcılık ve yaşam alanlarının yok edilmesi nedeniyle sayıları çok azaldı. Kaçak avcılığı sert şekilde cezalandırmak, ormanları korumak ve güvenli yeni yaşam alanları oluşturmak gerekir."
            },
            {
                front:{
                    question:"Nerde yaşar? Neden tehlikede? Nasıl koruyabiliriz?",
                    image:require("../images/WhatsApp Unknown 2026-12-03 at 15.48.20/Borneo orangutanı.jpeg"),

                },
                name:"Borneo orangutanı",
                back:"Güneydoğu Asya'daki Borneo Adası'nın yağmur ormanlarında ve ağaç tepelerinde yaşar. Palm yağı üretimi için ormanların kesilmesi ve yavrularının kaçırılması popülasyonu bitiriyor. Palm yağı içermeyen ürünler seçmek, ormanları korumak ve öksüz yavruları doğaya kazandırmak şarttır."
            },
            {
                front:{
                    question:"Nerde yaşar? Neden tehlikede? Nasıl koruyabiliriz?",
                    image:require("../images/WhatsApp Unknown 2026-12-03 at 15.48.20/Akdeniz foku.jpeg"),

                },
                name:"Akdeniz foku",
                back:"Akdeniz ve Atlas Okyanusu kıyılarında, insanlardan uzak sarp kayalıklarda ve su altı mağaralarında yaşar. Kıyılardaki turizm yapılaşması, balıkların azalması ve ağlara takılmaları ölümcül risk oluşturur. Üreme mağaralarının bulunduğu koyları koruma altına almak ve balıkçılıkta fok dostu ağlar kullanmak gerekir."
            },
            {
                front:{
                    question:"Nerde yaşar? Neden tehlikede? Nasıl koruyabiliriz?",
                    image:require("../images/WhatsApp Unknown 2026-12-03 at 15.48.20/Çizgili sırtlan.jpeg"),

                },
                name:"Çizgili sırtlan",
                back:"Afrika, Orta Doğu ve Türkiye'nin Güneydoğu Anadolu bölgesindeki kurak bozkırlarda yaşar. Yaşam alanlarının daralması, zehirli yemler ve yanlış inanışlar yüzünden insanlar tarafından vurulmaları tehlike yaratır. Halkı bilgilendirmek, yaban hayatı geçitleri yapmak ve zehirli yem kullanımını engellemek önemlidir."
            },
            {
                front:{
                    question:"Nerde yaşar? Neden tehlikede? Nasıl koruyabiliriz?",
                    image:require("../images/WhatsApp Unknown 2026-12-03 at 15.48.20/Kelaynak.jpeg")
                },
                name:"Kelaynak",
                back:"Fas'ta ve Türkiye'de (Şanlıurfa Birecik'te) sarp kayalıklarda ve nehir vadilerinde yaşar. Tarımda kullanılan kimyasal ilaçlar besinlerini zehirler; yaşam alanları ve baraj projeleri sayılarını azaltmıştır. Birecik'teki özel istasyonlarda güvenle çoğaltılmalı, tarım ilaçları denetlenmeli ve göç yolları güvence altına alınmalıdır."
            },
        ]
    },
    {
        id:"deck-2",
        title:"Bitkiler",
        cover:require("../images/WhatsApp Unknown 2026-12-03 at 15.48.20/Ters lale.jpeg"),
        cards:[
                        {
                front:{
                    question:"Nerde yaşar? Neden tehlikede? Nasıl koruyabiliriz?",
                    image:require("../images/WhatsApp Unknown 2026-12-03 at 15.48.20/Ters lale.jpeg")
                },
                name:"Ters lale",
                back:"Türkiye'nin Doğu ve Güneydoğu Anadolu bölgesindeki yüksek dağlarda ve serin yaylalarda yetişir. Süs bitkisi olarak satılmak için soğanlarının doğadan bilinçsizce sökülmesi neslini tüketmektedir. Doğadan soğan sökümünü yasaklamak, ağır para cezaları uygulamak ve seralarda üretimini teşvik etmek gerekir."
            },
            {
                front:{
                    question:"Nerde yaşar? Neden tehlikede? Nasıl koruyabiliriz?",
                    image:require("../images/WhatsApp Unknown 2026-12-03 at 15.48.20/Wollemi.jpeg")
                },
                name:"Wollemi çamı",
                back:"Yalnızca Avustralya'daki bir milli parkın derin ve gizli kanyonlarında yetişir. Doğadaki sayıları çok azdır; orman yangınları ve mantar hastalıkları türü tehdit eder. Yerini gizli tutmak, kanyona girişi yasaklamak, yangınlara karşı korumak ve botanik bahçelerinde çoğaltmak şarttır."
            },
            {
                front:{
                    question:"Nerde yaşar? Neden tehlikede? Nasıl koruyabiliriz?",
                    image:require("../images/WhatsApp Unknown 2026-12-03 at 15.48.20/Konya Gaşağı.jpeg")
                },
                name:"Konya gaşağı",
                back:"Sadece Türkiye'de, Konya'nın bozkır ve taşlık arazilerinde yetişen endemik bir bitkidir. Tarım alanlarının genişlemesi, kimyasal ilaçlar ve anız yakılması bitkinin yok olmasına yol açar. Yaşam alanlarını çitle çevirip korumak, çiftçilere eğitim vermek ve tohumlarını gen bankalarında saklamak gerekir."
            },
            {
                front:{
                    question:"Nerde yaşar? Neden tehlikede? Nasıl koruyabiliriz?",
                    image:require("../images/WhatsApp Unknown 2026-12-03 at 15.48.20/Anadolu sığlası.jpeg")
                },
                name:"Anadolu sığlası",
                back:"Başta Muğla (Köyceğiz) olmak üzere Güneybatı Anadolu'daki sulak dere kenarlarında yaşar. Sulak alanların kurutulması, kuraklık ve sığla yağı almak için ağaçlara yanlış yöntemlerle zarar verilmesi tehlike yaratır. Sulak alanları imara kapatmak, sığla yağı üretimini ağaca zarar vermeden ve bilimsel yöntemlerle yapmak gerekir."
            },
            {
                front:{
                    question:"Nerde yaşar? Neden tehlikede? Nasıl koruyabiliriz?",
                    image:require("../images/WhatsApp Unknown 2026-12-03 at 15.48.20/Sevgi çiçeği.jpeg")
                },
                name:"Sevgi çiçeği",
                back:"Yalnızca Ankara'nın Gölbaşı ilçesinde, nadasa bırakılmış tarla kenarlarında ve bozkırlarda yetişir. Hızlı kentleşme, tarlalarda kullanılan tarım ilaçları ve çiçeklerin koparılması çoğalmasını engeller. Alanları imara kapatmamak, çiftçileri tohum dökme zamanına kadar tarlayı sürmemeleri için desteklemek gerekir."
            },
        ]
    }
];
