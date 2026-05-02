// Sample data - Countries
const sampleData = [
    'Afghanistan','Albania','Algeria','Andorra','Angola','Argentina','Armenia','Australia','Austria','Azerbaijan','Bahamas','Bahrain','Bangladesh','Barbados','Belarus','Belgium','Belize','Benin','Bhutan','Bolivia','Bosnia and Herzegovina','Botswana','Brazil','Brunei','Bulgaria','Burkina Faso','Burundi','Cambodia','Cameroon','Canada','Cape Verde','Central African Republic','Chad','Chile','China','Colombia','Comoros','Congo','Costa Rica','Croatia','Cuba','Cyprus','Czech Republic','Czechia','Denmark','Djibouti','Dominica','Dominican Republic','Ecuador','Egypt','El Salvador','Equatorial Guinea','Eritrea','Estonia','Ethiopia','Fiji','Finland','France','Gabon','Gambia','Georgia','Germany','Ghana','Greece','Grenada','Guatemala','Guinea','Guinea-Bissau','Guyana','Haiti','Honduras','Hungary','Iceland','India','Indonesia','Iran','Iraq','Ireland','Israel','Italy','Ivory Coast',
    'Jamaica','Japan','Jordan','Kazakhstan','Kenya','Kiribati','Kosovo','Kuwait','Kyrgyzstan','Laos','Latvia','Lebanon','Lesotho','Liberia','Libya','Liechtenstein','Lithuania','Luxembourg','Madagascar','Malawi','Malaysia','Maldives','Mali','Malta','Marshall Islands','Mauritania','Mauritius','Mexico','Micronesia','Moldova','Monaco','Mongolia','Montenegro','Morocco','Mozambique','Myanmar','Namibia','Nauru','Nepal','Netherlands','New Zealand','Nicaragua','Niger','Nigeria','North Korea','North Macedonia','Norway','Oman','Pakistan','Palau','Palestine','Panama','Papua New Guinea','Paraguay','Peru','Philippines','Poland','Portugal','Qatar','Romania','Russia','Rwanda','Saint Kitts and Nevis','Saint Lucia','Saint Vincent and the Grenadines','Samoa','San Marino','Sao Tome and Principe','Saudi Arabia','Senegal','Serbia','Seychelles','Sierra Leone','Singapore','Slovakia','Slovenia','Solomon Islands','Somalia','South Africa','South Korea','South Sudan','Spain','Sri Lanka','Sudan','Suriname','Sweden','Switzerland','Syria','Taiwan','Tajikistan','Tanzania','Thailand','Timor-Leste','Togo','Tonga','Trinidad and Tobago','Tunisia','Turkey','Turkmenistan','Tuvalu','Uganda','Ukraine',
    'United Arab Emirates','United Kingdom','United States','Uruguay','Uzbekistan','Vanuatu','Vatican City','Venezuela','Vietnam','Yemen','Zambia','Zimbabwe',
];

// Debounce function 
function debounce(func, delay) {
    let timeoutId;
    return function (...args) {
        clearTimeout(timeoutId);
        timeoutId = setTimeout(() => func(...args), delay);
    };
}

// DOM elements
const searchInput = document.getElementById('searchInput');
const resultsList = document.getElementById('resultsList');
const noResults = document.getElementById('noResults');
const typingText = document.getElementById('typingText');
const statusIndicator = document.getElementById('statusIndicator');

// Filter results
function filterResults(query) {
    typingText.classList.remove('show');
    statusIndicator.classList.remove('typing');

    resultsList.innerHTML = '';

    if (!query.trim()) {
        resultsList.classList.remove('show');
        noResults.classList.remove('show');
        return;
    }

    const filtered = sampleData.filter(item =>
        item.toLowerCase().includes(query.toLowerCase())
    );

    if (filtered.length === 0) {
        noResults.classList.add('show');
        resultsList.classList.remove('show');
    } else {
        noResults.classList.remove('show');
        resultsList.classList.add('show');

        filtered.forEach(item => {
            const li = document.createElement('li');
            li.className = 'result-item';
            li.textContent = item;
            
            li.addEventListener('click', () => {
                searchInput.value = item;
                resultsList.classList.remove('show');
                noResults.classList.remove('show');
            });
            
            resultsList.appendChild(li);
        });
    }
}

const debouncedFilter = debounce(filterResults, 500);

searchInput.addEventListener('input', (e) => {
    const query = e.target.value;

    if (query.trim()) {
        typingText.classList.add('show');
        statusIndicator.classList.add('typing');
    } else {
        typingText.classList.remove('show');
        statusIndicator.classList.remove('typing');
        resultsList.classList.remove('show');
        noResults.classList.remove('show');
    }

    debouncedFilter(query);
});

document.addEventListener('click', (e) => {
    if (!e.target.closest('.search-wrapper') && !e.target.closest('.results-container')) {
        resultsList.classList.remove('show');
        noResults.classList.remove('show');
    }
});
