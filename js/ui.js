// * Html'den çekilecek eleanları bir arada tutan obje

const elements={

    form: document.querySelector("form"),
    loader:document.querySelector("#loader"),
    errorMessage:document.querySelector("#error-message"),
    weatherContainer:document.querySelector("#weather-container"),
    location:document.querySelector("#location"),
    countryFlag:document.querySelector(".country-flag img"),
    date:document.querySelector("#date"),
    temperature:document.querySelector("#temperature"),
    feelLike:document.querySelector("#feel-like"),
    weatherIcon:document.querySelector(".weather-icon img"),
    weatherDescription:document.querySelector("#weather-description"),
    windSpeed: document.querySelector("#wind-speed"),
    humidity: document.querySelector("#humidity"),
    pressure: document.querySelector("#pressure"),
    citiesDataList: document.querySelector("#turkish-cities"),
    themeBtn: document.querySelector("#theme-toggle-btn"),






};


// * Loader'ı aktif eden fonksiyon


const showLoader =()=>{

    elements.loader.style.display = "flex";

    elements.weatherContainer.classList.add("hidden");
};





// * Loader'ı yok eden fonksiyon


const hideLoader = ()=>{


    elements.loader.style.display="none";
};


// * Error'ı render eden fonksiyon

const showError = ()=>{

    // * Error'ın gözükmesi için show classı ekle 

    elements.errorMessage.classList.add("show");
};


// * Error'ı gizleyen fonksiyon

// * Biz hata yakalandığında önceden html'de hazırladığımız error yapısına scss'de class ekleyerek hatanın görünmesini, sağladık yukarıda showError fonksiyonunu yazdık, main.js 'de try catch içerisinde hata ile görünmesi istediğimizden çalıştırdık. Fakat çalıştıktan sonra biz doğru bir şehir ismi girip devam ettiğimizde de ekrandan error gitmez bundan dolayı böyle durumlarda error yapısını kaldıracak fonksiyonu yazarız, bu fonksiyon aşağıda olduğu gibidir.

const hideError =()=>{

    // * Error mesajını ekrandan kaldırmak için show classını kaldır.

    elements.errorMessage.classList.remove("show");
};



// * Api'dan gelen hava durumu verisi ve bayrak ile arayüzü renderlayan fonksiyon

const displayWeather =(data,flagUrl)=>{

    // * Güncel tarih verisini elde et

    const date =new Date().toLocaleDateString("tr", {

        day:"numeric",
        month:"long",
        year:"numeric",

        weekday:"long",

    });

    // * new Date() ile tarihi aldık ve bir değişkene atadık, fakat biz hem bir konuma göre veriler almayı hem de içerisinde verinin bize ne şekilde verileceğine dair ayarşamalar yapmayı istiyoruz. Misal ay rakamla mı yazıyla mı yazılacak gibisinden , bunun için toLocalDateString() kullanıp, parantezin içerisinde ilk önce konumu belirleyip, virgül atıp sonra ayarlar yaparız. Ayarlamaları süslü parantezin içerisinde yaparız. misal parantezin içerisine day: atarsak two digit, nümeric gibi 2 seçenek çıkar önümüze. two digit ile nümericin farkı eğer two digit dersek ilk on günü misal 9. günü 09 olarak yazar, nümeric dersek direk 9 diye yazar. Biz çalışmada 9 olarak kullandığımızdan doğal olarak nümeric kullanırız. Ay içinse month dediğimizde 4 tane seçenek çıkar two digit dersek misal mart ayını 03 olarak yazarken, long dersek march, ya da mart, short dersek mar gibisinden yazar. Yıl içinse two digit ve nümeric vardır, two digit dersek 25, nümeric dersek 2025 yazar biz nümerici kullanacağız. weekday ise haftanın hangi günü olduğunu belirlememize yarar, long dediğimiz için uzun bir şekilde perşembe sonucunu alırız.

    

    

    // * Şehir adı ve ülke kodunu güncelle

    elements.location.textContent=`${data.name},${data.sys.country}`;

    // * Bayrağı güncelle

    elements.countryFlag.src=flagUrl;

    // * Yukarıda src yapmayıp innerhtml ile de yapabiliriz. Html'den img bölümünü kesip burada back tick içerisinde img src=${flagUrl} ile de dinamik hale getirebiliriz fakat biz yukarıda elements içerisinde html elemanı çekilirken artı img classını da ekleyerek sorunu çözdük. Hocanın metodu ise elements.countryFlag.innerHTML = ` <img src="${flagUrl}" alt="flag" />`;

    // * Tarihi güncelle

    elements.date.textContent =date;

    // * Sıcaklık ve hissedilen sıcaklığı güncelle

    elements.temperature.textContent = Math.round(data.main.temp) + "°C";

    // * Yukarıda elements objesi içerisine çektiğimiz html temperature elementine api'dan çetiğimiz temperature değerini atadık. İnspect içerisinde göredüğümüz data verisinin main bölümünde bulunur temperature detayı temp adıyla ve biz bundan dolayı data.main.temp dedik fakat çektiğimiz değer ondalık olarak geldiğinden Math.round içerisine alarak tam sayıya yuvarlayarak html kartına textContent ile içerik olarak verdik. Ayrıca kartta celcius detayını da görmek istediğimizden sonuna +"°C" detayını da ekledik.

    elements.feelLike.textContent=`Hissedilen ${Math.round(data.main.feels_like) +"°C"} `;

    // * feels-like yani hissedilen sıcaklık bölümünde bize sunulan şablonda sıcaklığın ön kısmında "Hissedilen" yazar bundan dolayı biz feellike bölümünün karşı tarafını backtick içerisinde yazarız ve yazım yukarıdaki gibi `Hissedilen ${Math.round(data.main.feels_like) +"°C"} `; şeklinde olur.


    // * Icon ve description kısmını güncelle

    // * Bu bölüm bir şehir girip arattığımızda önümüze çıkan şehrin hava durumunun o anki halinin gösterimini sağlayan ıcon bölümü ve altındaki hava durumunu misal güneşli diye açıklayan açıklama bölümü içindir. Misal güneşli havalar için güneş şeklinde bir ıcon alırız ve güneşli api'dan.


    elements.weatherIcon.src=` https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;

    elements.weatherDescription.textContent=`${data.weather[0].description}`;


    // * Wind && Humidity && Pressure kısımlarını güncelle

    elements.windSpeed.textContent=`${data.wind.speed} m/s`;
    elements.humidity.textContent=`${data.main.humidity} %`;
    elements.pressure.textContent=`${data.main.pressure} hPa`;





    // * Weather Container'ı görünür kıl



    elements.weatherContainer.classList.remove("hidden");



    
};


// * Theme iconunu güncelleyen fonksiyon

// * Biz aşağıda eğer ekran dark modda ise güneş iconunun, açık modda ise ay iconunun olacağı bir fonksiyon oluşturacağız. Theme'ya göre karar vereceğimizden. Bundan dolayı ilk önce bir theme parametresi atadık.

const updateThemeIcon =(theme)=>{

    // * Icon'a eriş

    // * elements içerisinde ulaşılmış themeBtn içerisindeki icona "i" burada ulaşıp icon değişkenine atıyoruz.

   const icon = elements.themeBtn.querySelector("i");


    // * Buton içeriği eğer theme koyu theme ise güneş, değilse ay iconu olsun

    // * icon değişkeninin theme adı light ise fa-moon değilse fa-sun olsun diyoruz ve bunu if-else yerine ternary(koşul) operatörüyle yapıyoruz

    icon.className = theme == "light" ? "fa-solid fa-moon" : "fa-solid fa-sun";

    
};

export {elements,displayWeather,showLoader,hideLoader,showError, hideError, updateThemeIcon};