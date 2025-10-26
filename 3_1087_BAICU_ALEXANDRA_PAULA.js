const btn_analiza=document.querySelector(".btn_generare_analiza");
let lista=[]; //lista globala de elemente 
let vectorAn=[];
const urls={  //array cu urls date PIB,SV,POP
    PIB:"https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/sdg_08_10?na_item=B1GQ&unit=CLV10_EUR_HAB&time=2009&time=2010&time=2011&time=2012&time=2013&time=2014&time=2015&time=2016&time=2017&time=2018&time=2019&time=2020&time=2021&time=2022&time=2023&geo=BE&geo=BG&geo=CZ&geo=DK&geo=DE&geo=EE&geo=IE&geo=EL&geo=ES&geo=FR&geo=HR&geo=IT&geo=CY&geo=LV&geo=LT&geo=LU&geo=HU&geo=MT&geo=NL&geo=AT&geo=PL&geo=PT&geo=RO&geo=SI&geo=SK&geo=FI&geo=SE",
    SV:"https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/demo_mlexpec?sex=T&age=Y1&time=2009&time=2010&time=2011&time=2012&time=2013&time=2014&time=2015&time=2016&time=2017&time=2018&time=2019&time=2020&time=2021&time=2022&time=2023&geo=BE&geo=BG&geo=CZ&geo=DK&geo=DE&geo=EE&geo=IE&geo=EL&geo=ES&geo=FR&geo=HR&geo=IT&geo=CY&geo=LV&geo=LT&geo=LU&geo=HU&geo=MT&geo=NL&geo=AT&geo=PL&geo=PT&geo=RO&geo=SI&geo=SK&geo=FI&geo=SE",
    POP:"https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/demo_pjan?sex=T&age=TOTAL&time=2009&time=2010&time=2011&time=2012&time=2013&time=2014&time=2015&time=2016&time=2017&time=2018&time=2019&time=2020&time=2021&time=2022&time=2023&geo=BE&geo=BG&geo=CZ&geo=DK&geo=DE&geo=EE&geo=IE&geo=EL&geo=ES&geo=FR&geo=HR&geo=IT&geo=CY&geo=LV&geo=LT&geo=LU&geo=HU&geo=MT&geo=NL&geo=AT&geo=PL&geo=PT&geo=RO&geo=SI&geo=SK&geo=FI&geo=SE"
    
}

//CAND APASAM PE INCARCA DATE--->apelam functia getData()
document.addEventListener('DOMContentLoaded',function(){
    const buton=document.getElementById('load');
    buton.addEventListener('click',function(){
         getData();
    });
});

//FUNCTIA PENTRU PRELUAREA DATELOR
//await folosit pentru a astept ca serverul sa returneze raspunsul, adica datele

//fara await fetch incepe sa incarce date dar cealalta functie nu ar mai astepta raspunsul corect si ar incepe sa le transforme pe restu in json
async function getData() {
    //URL pib
    const pibURL="https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/sdg_08_10?na_item=B1GQ&unit=CLV10_EUR_HAB&time=2009&time=2010&time=2011&time=2012&time=2013&time=2014&time=2015&time=2016&time=2017&time=2018&time=2019&time=2020&time=2021&time=2022&time=2023&geo=BE&geo=BG&geo=CZ&geo=DK&geo=DE&geo=EE&geo=IE&geo=EL&geo=ES&geo=FR&geo=HR&geo=IT&geo=CY&geo=LV&geo=LT&geo=LU&geo=HU&geo=MT&geo=NL&geo=AT&geo=PL&geo=PT&geo=RO&geo=SI&geo=SK&geo=FI&geo=SE";
    const pibDate=await fetchJSON(pibURL);//astept da toate datele sa fie incarcate
    const pib_procesat=procesareDate(pibDate,"PIB");

    //URL speranta
    const sperantaURL="https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/demo_mlexpec?sex=T&age=Y1&time=2009&time=2010&time=2011&time=2012&time=2013&time=2014&time=2015&time=2016&time=2017&time=2018&time=2019&time=2020&time=2021&time=2022&time=2023&geo=BE&geo=BG&geo=CZ&geo=DK&geo=DE&geo=EE&geo=IE&geo=EL&geo=ES&geo=FR&geo=HR&geo=IT&geo=CY&geo=LV&geo=LT&geo=LU&geo=HU&geo=MT&geo=NL&geo=AT&geo=PL&geo=PT&geo=RO&geo=SI&geo=SK&geo=FI&geo=SE";
    const sperantaDate=await fetchJSON(sperantaURL);
    console.log("Date speranță de viață:", sperantaDate);

    const speranta_procesat=procesareDate(sperantaDate,"SV");

    //URL Populatie
    const popURL="https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/demo_pjan?sex=T&age=TOTAL&time=2009&time=2010&time=2011&time=2012&time=2013&time=2014&time=2015&time=2016&time=2017&time=2018&time=2019&time=2020&time=2021&time=2022&time=2023&geo=BE&geo=BG&geo=CZ&geo=DK&geo=DE&geo=EE&geo=IE&geo=EL&geo=ES&geo=FR&geo=HR&geo=IT&geo=CY&geo=LV&geo=LT&geo=LU&geo=HU&geo=MT&geo=NL&geo=AT&geo=PL&geo=PT&geo=RO&geo=SI&geo=SK&geo=FI&geo=SE";
    const popDate=await fetchJSON(popURL);
    const pop_procesat=procesareDate(popDate,"POP");

    
}
//Fct care descarca datele json
async function fetchJSON(url)
{
    //in date vom incarca datele de la url primit  
    const date=await fetch(url);
    //dupa ce le a primit, await response.json asteapta ca datele sa fie procesate in format json
    return await date.json();
}

//functie pentru a obtine lista de date combine intre anii si tara pentru fiecare indicator
function procesareDate(json, indicator) { //primeste json ce contine 
    const { dimension, value } = json; //extragem din obiectul json valoarea indicatorului specificat in antet, si vectorul dimension ce contine tarile si anii

    const tari = Object.keys(dimension.geo.category.index); // Lista de țări
    const years = Object.keys(dimension.time.category.index); // Lista de ani

   
    // Iterăm prin fiecare combinație de țară și an
    tari.forEach((country) => {
        years.forEach((year) => {
            // Obținem indexul valorii pentru această combinație
            const countryIndex = dimension.geo.category.index[country];
            const yearIndex = dimension.time.category.index[year];

            // Calculăm indexul global
            const globalIndex = countryIndex * years.length + yearIndex;

            // Verificăm dacă există valoare pentru acest index
            let val;
            if (value[globalIndex] !== undefined) {
                val = value[globalIndex];
            } else {
                val = "Date lipsa";
            }

            // Adăugăm în listă
            lista.push({
                tara: country,
                an: year,
                indicator: indicator,
                valoare: val,
            });
        });
    });

    console.log(lista);
    return lista;
}

//CERINTA 1--->Analizarea datelor grafic SVG
document.getElementById("btn_generare_analiza").addEventListener("click",async () => {

    //de comentat
    //Preluam tara din radio button-ul selectat
    const taraSelectata=document.querySelector('input[name="tara"]:checked');
    const tara=taraSelectata.value;// extragem toate datele din tara respectiva...
   // console.log("tara selectata",tara);

     //Preluam indicatorul din radio button-ul selectat
    const indicatorSelectat=document.querySelector('input[name="indicator"]:checked');
    const indicator=indicatorSelectat.value;//extragem toate datele de unde apare indicatorul selectat
    //console.log("Indicator selectat",indicator);

    //in date procesate vom avea lista filtrara, unde se vor gasi exclusiv date ale tarii si ale indicatorului selectat--->valorile pe ani ai indicatorului
    const dateprocesate = lista.filter(entry => entry.tara === tara && entry.indicator === indicator);
   console.log("Date procesate pentru filtrare:", dateprocesate);

   //functia pentru desenare grafic cu datele filtrate
   // drawFilteredChart(dateprocesate,tara);
   drawFilteredChart(dateprocesate);
   
});

function drawFilteredChart(filteredData) {
   
    //dimensiuni necesare
    const width = 800;//dim  totala a svg
    const height = 400;
    const margin = 100;//separa axele graficului de limita maxima a svg
    const chartWidth = width - 2 * margin;//dim graficului
    const chartHeight = height - 2 * margin;

    
    const chart = document.getElementById("chart");
    chart.innerHTML = "";//elimina grafic vechi pentru a nu se suprapune cu cel nou

    //vom crea elem svg in javascript
    const svgNS = "http://www.w3.org/2000/svg"; //svg face parte dintr un spatiu de nume diferit fata de cel al paginii
    const svg = document.createElementNS(svgNS, "svg");
    svg.setAttribute("width", width);//i-am atribuit dim specificate 
    svg.setAttribute("height", height);
    chart.appendChild(svg);//svg adaugat in int lui chart

    // Convertim și verificăm datele
    const validData = filteredData
        .filter(d =>  d.valoare != null && !isNaN(d.valoare))//pentru a ignora datele lipsa
        .map(d => ({ an: new Date(d.an, 0), valoare: d.valoare })); // Convertim anul în obiect Date
         // an: new Date(d.an, 0)->cream obj Data cu anul specificat
   

    // Calculăm limitele scărilor
    const xMin = Math.min(...validData.map(d => d.an));
    const xMax = Math.max(...validData.map(d => d.an));
    const yMax = Math.max(...validData.map(d => d.valoare)) * 1.5;//penntru a lasa spatiu in grafic

    // Funcții de scalare
    //x=an transformat intr o pozitie pe axa X avand in vedere dimensiunile graficului
    const xScale = x => margin + ((x - xMin) / (xMax - xMin)) * chartWidth;
    const yScale = y => chartHeight + margin - (y / yMax) * chartHeight;

    // Desenăm axa X
    const xAxis = document.createElementNS(svgNS, "line");
    xAxis.setAttribute("x1", margin);
    xAxis.setAttribute("y1", chartHeight + margin);
    xAxis.setAttribute("x2", chartWidth + margin);
    xAxis.setAttribute("y2", chartHeight + margin);
    xAxis.setAttribute("stroke", "black");
    svg.appendChild(xAxis);//am creat o linie orizontala

    // Etichetele axei X
    const years = validData.map(d => d.an.getFullYear());//fct nativa pt a extrage doar anii
    const aniiUnici = [...new Set(years)];//creeaza un set doar cu valori unice din years, fiind covertit intr un array

    aniiUnici.forEach(year => {
        const x = xScale(new Date(year, 0));
        const text = document.createElementNS(svgNS, "text");
        text.setAttribute("x", x);
        text.setAttribute("y", chartHeight + margin + 20);
        text.textContent = year;
        svg.appendChild(text);//am plasat anul pe axa X
    });

    // Desenăm axa Y
    const yAxis = document.createElementNS(svgNS, "line");
    yAxis.setAttribute("x1", margin);
    yAxis.setAttribute("y1", margin);
    yAxis.setAttribute("x2", margin);
    yAxis.setAttribute("y2", chartHeight + margin);
    yAxis.setAttribute("stroke", "black");
    svg.appendChild(yAxis);//axa Y verticala

    // Etichetele axei Y
    for (let i = 0; i <= 5; i++) {//fragmentam in 5 segmente
        const yValue = (yMax / 5) * i;
        const y = yScale(yValue);
        const text = document.createElementNS(svgNS, "text");
        text.setAttribute("x", margin - 10);
        text.setAttribute("y", y + 5);
        text.setAttribute("text-anchor", "end");
        text.textContent = yValue.toFixed(0);
        svg.appendChild(text);
    }

    //linia graficului
    const path = document.createElementNS(svgNS, "path");//path pt desenarea liniei
    const pathData = validData
        .map((d, i) => {//parcurgem fiecare pct de date
            const x = xScale(d.an);//coord X pe baza anului
            const y = yScale(d.valoare);//coord Y pe baza valorii
            return i === 0 ? `M ${x} ${y}` : `L ${x} ${y}`;//muta coordonatele de la primu punct M la urmatoarele coord L
        })
        .join(" ");
    path.setAttribute("d", pathData);
    path.setAttribute("fill", "none");
    path.setAttribute("stroke", "blue");
    path.setAttribute("stroke-width", 2);
    svg.appendChild(path);

    // Adăugăm punctele de pe grafic
    validData.forEach(d => {
        const pct = document.createElementNS(svgNS, "circle");
        pct.setAttribute("cx", xScale(d.an));
        pct.setAttribute("cy", yScale(d.valoare));
        pct.setAttribute("r", 4);
        pct.setAttribute("fill", "red");
        svg.appendChild(pct);

        //cerinta 2
        // Tooltip pentru fiecare punct
        pct.addEventListener("mouseover", event => {
            const tooltip = document.getElementById("tooltip");
            tooltip.style.display = "block";
            tooltip.style.left = event.pageX + 10 + "px";//unitatea de masura
            tooltip.style.top = event.pageY - 10 + "px";
            tooltip.innerHTML = `An: ${d.an.getFullYear()}<br>Valoare: ${d.valoare}`;
        });
        //pentru a disparea
        pct.addEventListener("mouseout", () => {
            const tooltip = document.getElementById("tooltip");
            tooltip.style.display = "none";
        });
    });
}

//CERINTA 3
//cand apasam pe butonul generare bubble chart--->apelam functia de desenare
document.getElementById("btn_bubble").addEventListener("click",async () => {

   const anSelectat = document.querySelector('input[name="an"]:checked');
    if (!anSelectat) {
        console.error("Nu a fost selectat niciun an.");
        return;
    }

    const an = parseInt(anSelectat.value, 10); // am convertit la int, altfel imi lua anSelectat ca si string si nu imi mergea filtrarea in functie de an
    const dateprocesate = lista.filter(d => parseInt(d.an, 10) === an);
    //in dateprocesate am toate datele despre toti indicatori ai toate tarilor in functie de anul selectat...ex:pentru anul 2009 avem salvat toti cei 3 indicatori pentru toate tarile
   // console.log("Date filtrate pe anul:",an, dateprocesate); 
    drawBubbleChart(dateprocesate); 
});


//de comentat
function drawBubbleChart(dateprocesate) {
    // Transformăm datele pentru a le organiza după țară și indicator
    const vector=[];
    //cream un nou arrray cu structura prezentat mai jos pentru a putea face diferenta dintre indicatori
    //in cazul in care nu 
    dateprocesate.forEach(entry => {
       let existing = vector.find(d => d.tara === entry.tara && d.an === entry.an);
      /*
      verifici dacă pentru țara și anul curent există deja un obiect în vector.
       Dacă există, existing va conține obiectul respectiv, iar dacă nu, va fi undefined.
      */

        if (!existing) {
            existing = {
                tara: entry.tara,
                an: entry.an,
                pibDate: null,
                sperantaDate: null,
                popDate: null
            };
            vector.push(existing); //aici va fi creata lista mea structurata pentru fiecare indicator
        }

        /*
        După ce ai găsit sau creat obiectul 
        pentru combinația țară-an, îți atribui valorile corespunzătoare fiecărui indicator:
        */
        // Mapăm indicatorii pe câmpurile obiectului
        if (entry.indicator === "PIB") {
            existing.pibDate = entry.valoare;
        } else if (entry.indicator === "SV") {
            existing.sperantaDate = entry.valoare;
        } else if (entry.indicator === "POP") {
            existing.popDate = entry.valoare;
        }
    });

    console.log("VECTOR ORGANIZAT PENTRU BUBBLE CHART", vector);
    //SUNT ORGANIZATE

    const canvas = document.getElementById("bubbleChart");
    const ctx = canvas.getContext("2d");//context de desen 2D
    const tooltip = document.getElementById("tooltip");


    // stergem canvas-ul
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Dimensiuni și margini
    const margin = 70;//intre continut si marginile canvas
    const width = canvas.width - 2 * margin;
    const height = canvas.height - 2 * margin;


// Calculăm valoarea implicită pentru speranța de viață
    const defaultSperanta = 70;

    // Determinăm valorile maxime
    const maxValueX = Math.max(...vector.map(d => d.pibDate || 0));
    const maxValueY = Math.max(
        ...vector.map(d => d.sperantaDate !== undefined && d.sperantaDate !== null && !isNaN(d.sperantaDate) 
            ? d.sperantaDate 
            : defaultSperanta // Setăm valoarea implicită dacă este undefined
        )
    );
    const maxValueR = Math.max(...vector.map(d => d.popDate || 0));

    console.log("MaxValueX:", maxValueX);
    console.log("MaxValueY:", maxValueY);
    console.log("MaxValueR:", maxValueR);

    // Funcții de scalare
    /*
    val / (maxValueX || 1): Împarte valoarea PIB-ului curent 
    la valoarea maximă a PIB-ului, pentru a obține un procentaj din valoarea maximă.
    * width: Apoi acest procentaj este multiplicat cu lățimea disponibilă pe canvas
     (excluzând marginile), pentru a obține un punct pe axa X.
    */
    const xScale = val => margin + (val / (maxValueX || 1)) * width;//val pib->pe coord X
   //TRANSFORMA O VALOARE INTR O VALOARE DE COORDONATA PE AXA X A CAN
    const yScale = val => canvas.height - margin - (val / (maxValueY || 1)) * height;//sv->pe coord Y
   /*
   canvas.height - margin: Subtrage marginea pentru
  a ajusta poziția pe axa Y astfel încât să înceapă din partea de sus a canvas-ului.
   */
    const rScale = val => Math.max((val / (maxValueR || 1)) * 50, 5);//raza cercului->POP
    /*
    * 50: Apoi acest procentaj este multiplicat cu
     un factor (50), pentru a scala valoarea populației într-o rază a cerculu
     Folosește Math.max pentru a asigura că raza cercului nu este niciodată mai mică de 5px
    */

    // Desenăm axele
    ctx.strokeStyle = "black";
    ctx.lineWidth = 1;

    // Axa X
    ctx.beginPath();
    //linia incepe din coltu din stanga jos al canvaslui
    ctx.moveTo(margin, canvas.height - margin);//traseaza linia
    //linia se termina in coltul din dreapta jos
    ctx.lineTo(canvas.width - margin, canvas.height - margin);
    ctx.stroke();
    ctx.textAlign = "center";
    ctx.fillText("PIB per capita", canvas.width / 2, canvas.height - 10);

    // Axa Y
    ctx.save();
    /*
    Translația mută punctul
    de referință al canvas-ului la mijlocul pe verticală și la 20px de margine.
    */
    ctx.translate(20, canvas.height / 2);
    //roteste textul cu 90 de grade in sensul acelor de ceasornic la mijlocul pe verticala
    ctx.rotate(-Math.PI / 2);
    ctx.fillText("Speranta de viata", 0, 0);
    ctx.restore();//: Restaurează contextul pentru a anula transformările efectuate.
    ctx.beginPath();
    ctx.moveTo(margin, margin);
    ctx.lineTo(margin, canvas.height - margin);
    ctx.stroke();

    // Etichetele axelor
    for (let i = 0; i <= 5; i++) {
        const xValue = (maxValueX / 5) * i;//val pib pe 5segmente
        const yValue = (maxValueY / 5) * i;

        // Etichete pentru axa X
        /*
        Transformă aceste valori pentru a obține pozițiile corespunzătoare pe axele X și Y.
        */
        const xPos = xScale(xValue);
        ctx.fillText(xValue.toFixed(0), xPos, canvas.height - margin + 20);

        // Etichete pentru axa Y
        const yPos = yScale(yValue);
        ctx.fillText(yValue.toFixed(0), margin - 20, yPos);
    }

    // Desenăm cercurile 
   const cercuri = vector.map(d => {//parcurge fiecare tara din vectorul de date
       if (d.pibDate && d.sperantaDate && d.popDate) {
           const x = xScale(d.pibDate);//se transforma val PIB intr o valoare corespunzatoare pe axaX folosind fct xScale
          const y = yScale(d.sperantaDate);
           const radius = rScale(d.popDate);
           /*
           se întoarce un obiect nou care conține
        toate datele inițiale ale țării plus coordonatele X și Y și raza cercului.
           */
            return { ...d, x, y, radius };
        }
        
      return null;
   })

    cercuri.forEach(b => { //parcurgem elem din cercuri
        ctx.beginPath();
        ctx.arc(b.x, b.y, b.radius, 0, 2 * Math.PI);//desenare cerc ce primeste coord cemtrului,raza,un unghi de incepit si unul de final
        ctx.fillStyle = "rgba(247, 4, 166, 0.7)";
        ctx.fill();
        ctx.strokeStyle = "purple";
        ctx.stroke();
    });

    // tooltip-ul
    canvas.addEventListener("mousemove", event => {
        const rect = canvas.getBoundingClientRect();//returneaza obj care contine info despre poz+dimensiunea canvas
       /*
       event.clientX 
       reprezintă poziția orizontală a mouse-ului față de colțul din stânga sus al ferest
       */
       
        const mouseX = event.clientX - rect.left;//poz  orizontala a mouse ului
        const mouseY = event.clientY - rect.top;//poz verticala a mouse ului

        const bubble = cercuri.find(b => {//verificam daca mouse ul se afla in int bulei
            /*
            Se calculează distanța 
            între poziția mouse-ului (mouseX, mouseY) și centrul cercului (b.x, b.y).
            */
            
            const distance = Math.sqrt((mouseX - b.x) ** 2 + (mouseY - b.y) ** 2);
            //daca pozitia se afla sau nu in interiorul cercului
            return distance <= b.radius;
        });

        if (bubble) {
            tooltip.style.display = "block";
            tooltip.style.left = event.pageX + 10 + "px";
            tooltip.style.top = event.pageY - 10 + "px";
            tooltip.innerHTML = `
                Tara: ${bubble.tara}<br>
                PIB: ${bubble.pibDate}<br>
                Speranta de viata: ${bubble.sperantaDate}<br>
                Populatie: ${bubble.popDate}M
            `;
        } else {
            tooltip.style.display = "none";
        }
    });
}


//cerinta 6
//cand apasam pe butonul  genereaza tabel, vom genera tabelul
document.getElementById("btn_tabel").addEventListener("click",async ()=>{
    const anSelectat = document.querySelector('input[name="an"]:checked');
    if (!anSelectat) {
        console.error("Nu a fost selectat niciun an.");
        return;
    }
    const an = parseInt(anSelectat.value, 10); // am convertit la int
    const dateprocesate = lista.filter(d => parseInt(d.an, 10) === an);
    console.log("Date TABEL",an, dateprocesate);  //MERGE

   const vector=[];
    dateprocesate.forEach(entry => {
        let existing = vector.find(d => d.tara === entry.tara && d.an === entry.an);

        if (!existing) {
            existing = {
                tara: entry.tara,
                an: entry.an,
                pibDate: null,
                sperantaDate: null,
                popDate: null
            };
            vector.push(existing);
        }

        // Mapăm indicatorii pe câmpurile obiectului
        if (entry.indicator === "PIB") {
            existing.pibDate = entry.valoare;
        } else if (entry.indicator === "SV") {
            existing.sperantaDate = entry.valoare;
        } else if (entry.indicator === "POP") {
            existing.popDate = entry.valoare;
        }
    });

    console.log("VECTOR ORGANIZAT PENTRU BUBBLE CHART", vector);


    //calculamm mediile 
    const mediaPIB=calculareMedie(vector.map(d=>d.pibDate));
    console.log("MEDIA PIB",mediaPIB);
    const mediaSperanta=calculareMedie(vector.map(d=>d.sperantaDate));
    console.log("MEDIA PIB",mediaSperanta);
    const mediaPop=calculareMedie(vector.map(d=>d.popDate));
    console.log("MEDIA PIB",mediaPop);

   createTable(vector,mediaPIB,mediaSperanta,mediaPop);

});
function createTable(vector,mediaPIB,mediaSperanta,mediaPop){
   const tbody=document.querySelector('#tablecontainer tbody');//selectam tbody din tabelul cu di ul tablecontainer
    tbody.innerHTML="";

   vector.forEach(b=>{//iteram prin fiecare obj din vector
         const tr=document.createElement("tr");//cream un rand pt table

         const tdTara=document.createElement("td");//celula pt numele tarii

         tdTara.textContent=b.tara;
         tr.appendChild(tdTara);

         const tdPIB=document.createElement("td");//cel pt pib
         tdPIB.textContent=b.pibDate ||"NA";//setam cont celului
         tdPIB.style.backgroundColor=getColor(b.pibDate,mediaPIB);//culoarea de fundal in fct de media PIB
         tr.appendChild(tdPIB);//adaugam celula la rnad

         const tdSV=document.createElement("td");
         tdSV.textContent=b.sperantaDate ||"NA";
         tdSV.style.backgroundColor=getColor(b.sperantaDate,mediaSperanta);
         tr.appendChild(tdSV);

         const tdPOP=document.createElement("td");
         tdPOP.textContent=b.popDate ||"NA";
         tdPOP.style.backgroundColor=getColor(b.popDate,mediaPop);
         tr.appendChild(tdPOP);

         tbody.appendChild(tr);
   });
}

//culoarea de fundal pt fiecarecelula din tabel in fct de medie si valoare
// Functia getColor este folosită pentru a calcula culoarea de fundal a fiecărei celule dintr-un tabel
// în funcție de valoarea sa și de media valorilor.
function getColor(value, media) {
    // Verifică dacă valoarea este invalidă (null sau NaN) și, în acest caz, returnează o culoare implicită (galben).
    if (value === null || isNaN(value)) return ("rgb(255,255,0)");

    // Calcularea raportului între valoarea curentă și media.
    // Acest raport va fi folosit pentru a determina dacă valoarea este mai mare sau mai mică decât media.
    // Valoarea raportului este limitată la intervalul [-1, 1].
    //impart la medie pentru a normaliza diferenta dintre val curenta si media-:dif mai usor de interpretat
    const ratio = Math.min(Math.max((value - media) / media, -1), 1);
    //-1 rosu inchis 1 verde intens 0 neutru
    //DA PROPORTIA DIFERENTEI DINTRE VAL CURENTA SI MEDIE

    // Amplificator pentru intensitatea culorii (100 în acest caz).
    const amplification = 100;

    // Calculul componentei de verde a culorii:
    // Dacă raportul este pozitiv (valoarea este mai mare decât media), verdele va crește.
    // Dacă raportul este negativ (valoarea este mai mică decât media), verdele va scădea.
    // Se limitează valoarea la 255 pentru a nu depăși culoarea maximă de verde.
    let green = Math.round(Math.min(255, amplification * 255 * Math.max(0, ratio)));

    // Calculul componentei de roșu a culorii:
    // Dacă raportul este negativ (valoarea este mai mică decât media), roșul va crește.
    // Dacă raportul este pozitiv (valoarea este mai mare decât media), roșul va scădea.
    // Se limitează valoarea la 255 pentru a nu depăși culoarea maximă de roșu.
    let red = Math.round(Math.min(255, amplification * 255 * Math.max(0, -ratio)));

    // Culoarea finală este formată din valorile de roșu, verde și 0 (pentru componenta albastră).
    let color = `rgb(${red},${green},0)`;

    // Returnează culoarea calculată.
    return color; // Mai multă luminozitate în culoare datorită amplificării.
}


function calculareMedie(valoare)
{
    //toate datele pib
    let sum=0;
    let nr=0;
    for(const v of valoare)
    {
        if(v!=null && !isNaN(v))
        {
            sum+=v;
            nr++;
        }
    }
    //returnam media
    return nr>0 ? sum/nr:0;  
}




