class WeatherApp {
    constructor() {
        // Lista popularnych miast z dodatkowymi danymi
        this.citiesData = {
            // Europa
            'London': { country: 'GB', timezone: 'GMT', temp: 15 },
            'Paris': { country: 'FR', timezone: 'CET', temp: 18 },
            'Berlin': { country: 'DE', timezone: 'CET', temp: 16 },
            'Madrid': { country: 'ES', timezone: 'CET', temp: 22 },
            'Rome': { country: 'IT', timezone: 'CET', temp: 21 },
            'Amsterdam': { country: 'NL', timezone: 'CET', temp: 14 },
            'Barcelona': { country: 'ES', timezone: 'CET', temp: 23 },
            'Vienna': { country: 'AT', timezone: 'CET', temp: 17 },
            'Prague': { country: 'CZ', timezone: 'CET', temp: 15 },
            'Budapest': { country: 'HU', timezone: 'CET', temp: 18 },
            'Warsaw': { country: 'PL', timezone: 'CET', temp: 14 },
            'Moscow': { country: 'RU', timezone: 'MSK', temp: 10 },
            'Istanbul': { country: 'TR', timezone: 'TRT', temp: 20 },
            'Athens': { country: 'GR', timezone: 'EET', temp: 24 },
            'Lisbon': { country: 'PT', timezone: 'WET', temp: 20 },
            'Dublin': { country: 'IE', timezone: 'GMT', temp: 13 },
            'Edinburgh': { country: 'GB', timezone: 'GMT', temp: 12 },
            'Manchester': { country: 'GB', timezone: 'GMT', temp: 14 },
            'Liverpool': { country: 'GB', timezone: 'GMT', temp: 14 },
            'Birmingham': { country: 'GB', timezone: 'GMT', temp: 15 },
            'Glasgow': { country: 'GB', timezone: 'GMT', temp: 12 },
            'Copenhagen': { country: 'DK', timezone: 'CET', temp: 13 },
            'Stockholm': { country: 'SE', timezone: 'CET', temp: 12 },
            'Oslo': { country: 'NO', timezone: 'CET', temp: 11 },
            'Helsinki': { country: 'FI', timezone: 'EET', temp: 10 },
            
            // USA & Kanada
            'New York': { country: 'US', timezone: 'EST', temp: 18 },
            'Los Angeles': { country: 'US', timezone: 'PST', temp: 25 },
            'Chicago': { country: 'US', timezone: 'CST', temp: 16 },
            'Houston': { country: 'US', timezone: 'CST', temp: 28 },
            'Phoenix': { country: 'US', timezone: 'MST', temp: 32 },
            'San Francisco': { country: 'US', timezone: 'PST', temp: 18 },
            'Seattle': { country: 'US', timezone: 'PST', temp: 15 },
            'Miami': { country: 'US', timezone: 'EST', temp: 30 },
            'Las Vegas': { country: 'US', timezone: 'PST', temp: 35 },
            'Boston': { country: 'US', timezone: 'EST', temp: 16 },
            'Toronto': { country: 'CA', timezone: 'EST', temp: 15 },
            'Vancouver': { country: 'CA', timezone: 'PST', temp: 14 },
            'Montreal': { country: 'CA', timezone: 'EST', temp: 14 },
            
            // Azja
            'Tokyo': { country: 'JP', timezone: 'JST', temp: 20 },
            'Seoul': { country: 'KR', timezone: 'KST', temp: 18 },
            'Beijing': { country: 'CN', timezone: 'CST', temp: 19 },
            'Shanghai': { country: 'CN', timezone: 'CST', temp: 22 },
            'Hong Kong': { country: 'HK', timezone: 'HKT', temp: 26 },
            'Singapore': { country: 'SG', timezone: 'SGT', temp: 30 },
            'Bangkok': { country: 'TH', timezone: 'ICT', temp: 32 },
            'Dubai': { country: 'AE', timezone: 'GST', temp: 38 },
            'Mumbai': { country: 'IN', timezone: 'IST', temp: 31 },
            'Delhi': { country: 'IN', timezone: 'IST', temp: 33 },
            
            // Australia & Oceania
            'Sydney': { country: 'AU', timezone: 'AEST', temp: 22 },
            'Melbourne': { country: 'AU', timezone: 'AEST', temp: 19 },
            'Brisbane': { country: 'AU', timezone: 'AEST', temp: 25 },
            'Perth': { country: 'AU', timezone: 'AWST', temp: 24 },
            'Auckland': { country: 'NZ', timezone: 'NZST', temp: 17 }
        };
        
        this.cityNames = Object.keys(this.citiesData);
        this.init();
    }

    init() {
        this.cityInput = document.getElementById('cityInput');
        this.searchBtn = document.getElementById('searchBtn');
        this.weatherContent = document.getElementById('weatherContent');
        this.suggestionsDropdown = document.getElementById('suggestionsDropdown');

        this.searchBtn.addEventListener('click', () => this.handleSearch());
        this.cityInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') this.handleSearch();
        });

        // Autocomplete
        this.cityInput.addEventListener('input', (e) => {
            this.showSuggestions(e.target.value);
        });

        // Close suggestions when clicking outside
        document.addEventListener('click', (e) => {
            if (!e.target.closest('.search-input-wrapper')) {
                this.hideSuggestions();
            }
        });

        // Load London by default
        this.searchCity('London');
    }

    showSuggestions(query) {
        if (!query || query.length < 1) {
            this.hideSuggestions();
            return;
        }

        const filtered = this.cityNames.filter(city => 
            city.toLowerCase().includes(query.toLowerCase())
        ).slice(0, 8);

        if (filtered.length === 0) {
            this.hideSuggestions();
            return;
        }

        this.suggestionsDropdown.innerHTML = filtered.map(city => `
            <div class="suggestion-item" onclick="weatherApp.selectCity('${city}')">
                <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" stroke="currentColor" stroke-width="2"/>
                    <circle cx="12" cy="10" r="3" stroke="currentColor" stroke-width="2"/>
                </svg>
                <span>${city}</span>
            </div>
        `).join('');

        this.suggestionsDropdown.classList.add('active');
    }

    hideSuggestions() {
        this.suggestionsDropdown.classList.remove('active');
    }

    selectCity(city) {
        this.cityInput.value = city;
        this.hideSuggestions();
        this.searchCity(city);
    }

    handleSearch() {
        const city = this.cityInput.value.trim();
        if (city) {
            this.searchCity(city);
        } else {
            this.showError('Please enter a city name.');
        }
    }

    searchCity(city) {
        this.showLoading();
        this.hideSuggestions();

        // Znajdź miasto (case insensitive)
        const foundCity = this.cityNames.find(
            c => c.toLowerCase() === city.toLowerCase()
        );

        if (!foundCity) {
            setTimeout(() => {
                this.showError(`City "${city}" not found. Please select from the suggestions or popular cities below.`);
            }, 500);
            return;
        }

        // Symuluj opóźnienie API
        setTimeout(() => {
            const weatherData = this.generateWeatherData(foundCity);
            this.displayWeather(weatherData);
        }, 800);
    }

    generateWeatherData(city) {
        const cityInfo = this.citiesData[city];
        
        const weatherTypes = [
            { main: 'Clear', description: 'clear sky', icon: '01d' },
            { main: 'Clouds', description: 'few clouds', icon: '02d' },
            { main: 'Clouds', description: 'scattered clouds', icon: '03d' },
            { main: 'Clouds', description: 'overcast clouds', icon: '04d' },
            { main: 'Rain', description: 'light rain', icon: '10d' },
            { main: 'Rain', description: 'moderate rain', icon: '09d' }
        ];

        // Wybierz pogodę bazując na temperaturze
        let weatherIndex;
        if (cityInfo.temp > 28) {
            weatherIndex = 0; // sunny for hot
        } else if (cityInfo.temp < 12) {
            weatherIndex = Math.floor(Math.random() * 2) + 3; // cloudy/rainy for cold
        } else {
            weatherIndex = Math.floor(Math.random() * weatherTypes.length);
        }

        const weather = weatherTypes[weatherIndex];
        const tempVariation = (Math.random() - 0.5) * 6; // ±3 stopnie
        const currentTemp = Math.round(cityInfo.temp + tempVariation);

        return {
            city: city,
            country: cityInfo.country,
            temperature: currentTemp,
            feelsLike: currentTemp + Math.floor(Math.random() * 3 - 1),
            weather: weather,
            humidity: Math.floor(Math.random() * 40) + 40,
            windSpeed: (Math.random() * 8 + 2).toFixed(1),
            pressure: Math.floor(Math.random() * 30) + 1000,
            visibility: (Math.random() * 5 + 5).toFixed(1),
            forecast: this.generateForecast(currentTemp)
        };
    }

    generateForecast(baseTemp) {
        const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'];
        const weatherIcons = ['01d', '02d', '03d', '10d'];
        const descriptions = ['sunny', 'partly cloudy', 'cloudy', 'light rain'];

        return days.map((day, index) => {
            const tempChange = (Math.random() - 0.5) * 4;
            const iconIndex = Math.floor(Math.random() * weatherIcons.length);
            
            return {
                day: day,
                temp: Math.round(baseTemp + tempChange),
                icon: weatherIcons[iconIndex],
                description: descriptions[iconIndex]
            };
        });
    }

    displayWeather(data) {
        const html = `
            <div class="main-weather">
                <div class="weather-header">
                    <div class="location-info">
                        <h2>${data.city}</h2>
                        <p>${data.country} • ${new Date().toLocaleDateString('en-US', { 
                            weekday: 'long', 
                            year: 'numeric', 
                            month: 'long', 
                            day: 'numeric' 
                        })}</p>
                    </div>
                    <div class="current-temp">
                        <div class="temp-display">${data.temperature}°C</div>
                        <p style="color: var(--text-muted);">Feels like ${data.feelsLike}°C</p>
                    </div>
                </div>

                <div class="weather-icon">
                    ${this.getWeatherSVG(data.weather.icon)}
                </div>

                <div class="weather-description">${data.weather.description}</div>

                <div class="weather-details">
                    <div class="detail-card">
                        <div class="detail-icon">
                            <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M12 2.69l5.66 5.66a8 8 0 11-11.31 0z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                            </svg>
                        </div>
                        <div class="detail-value">${data.humidity}%</div>
                        <div class="detail-label">Humidity</div>
                    </div>

                    <div class="detail-card">
                        <div class="detail-icon">
                            <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M9.59 4.59A2 2 0 1111 8H2m10.59 11.41A2 2 0 1014 16H2m15.73-8.27A2.5 2.5 0 1119.5 12H2" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                            </svg>
                        </div>
                        <div class="detail-value">${data.windSpeed} m/s</div>
                        <div class="detail-label">Wind Speed</div>
                    </div>

                    <div class="detail-card">
                        <div class="detail-icon">
                            <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M12 22s-8-4.5-8-11.8A8 8 0 0120 10.2c0 7.3-8 11.8-8 11.8z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                            </svg>
                        </div>
                        <div class="detail-value">${data.pressure} hPa</div>
                        <div class="detail-label">Pressure</div>
                    </div>

                    <div class="detail-card">
                        <div class="detail-icon">
                            <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <circle cx="12" cy="12" r="10" stroke="currentColor" stroke-width="2"/>
                                <path d="M2 12h20" stroke="currentColor" stroke-width="2"/>
                            </svg>
                        </div>
                        <div class="detail-value">${data.visibility} km</div>
                        <div class="detail-label">Visibility</div>
                    </div>
                </div>
            </div>

            <div class="forecast-container">
                <h3 class="forecast-title">5-Day Forecast</h3>
                <div class="forecast-grid">
                    ${data.forecast.map(day => `
                        <div class="forecast-card">
                            <div class="forecast-day">${day.day}</div>
                            <div class="forecast-icon">
                                ${this.getWeatherSVG(day.icon, 60)}
                            </div>
                            <div class="forecast-temp">${day.temp}°C</div>
                            <div class="forecast-desc">${day.description}</div>
                        </div>
                    `).join('')}
                </div>
            </div>
        `;

        this.weatherContent.innerHTML = html;
    }

    getWeatherSVG(icon, size = 100) {
        const svgs = {
            '01d': `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle cx="12" cy="12" r="5" fill="#fbbf24"/>
                <path d="M12 1v2m0 18v2M23 12h-2M3 12H1m17.66-7.66l-1.42 1.42M6.76 17.24l-1.42 1.42m0-12.9l1.42 1.42m9.9 9.9l1.42 1.42" stroke="#fbbf24" stroke-width="2" stroke-linecap="round"/>
            </svg>`,
            '02d': `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle cx="11" cy="8" r="3" fill="#fbbf24"/>
                <path d="M18 14h-1.26A6 6 0 109 18h9a4 4 0 000-8z" fill="#94a3b8" stroke="#64748b" stroke-width="2"/>
            </svg>`,
            '03d': `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M18 10h-1.26A8 8 0 109 20h9a5 5 0 000-10z" fill="#94a3b8" stroke="#64748b" stroke-width="2"/>
            </svg>`,
            '04d': `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M18 10h-1.26A8 8 0 109 20h9a5 5 0 000-10z" fill="#64748b" stroke="#475569" stroke-width="2"/>
                <path d="M14 16h-1.26A6 6 0 107 22h7a4 4 0 000-8z" fill="#94a3b8" stroke="#64748b" stroke-width="1.5"/>
            </svg>`,
            '09d': `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M18 10h-1.26A8 8 0 109 20h9a5 5 0 000-10z" fill="#64748b" stroke="#475569" stroke-width="2"/>
                <path d="M8 18v3m4-3v3m4-3v3" stroke="#3b82f6" stroke-width="2" stroke-linecap="round"/>
            </svg>`,
            '10d': `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M16 13v8m-8-8v8m4-8v8m4-10H8a4 4 0 000 8h8a4 4 0 000-8z" fill="#3b82f6" stroke="#2563eb" stroke-width="2" stroke-linecap="round"/>
            </svg>`,
            '13d': `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M20 17.58A5 5 0 0018 8h-1.26A8 8 0 104 16.25" stroke="#94a3b8" stroke-width="2" stroke-linecap="round"/>
                <path d="M8 16h.01M8 20h.01M12 18h.01M12 22h.01M16 16h.01M16 20h.01" stroke="#e0f2fe" stroke-width="3" stroke-linecap="round"/>
            </svg>`
        };

        return svgs[icon] || svgs['01d'];
    }

    showLoading() {
        this.weatherContent.innerHTML = `
            <div class="loading">
                <div class="loader"></div>
                <p>Fetching weather data...</p>
            </div>
        `;
    }

    showError(message) {
        this.weatherContent.innerHTML = `
            <div class="error-message">
                <h3>⚠️ Error</h3>
                <p>${message}</p>
                <p style="margin-top: 10px; font-size: 0.9rem;">Try typing a city name and selecting from suggestions.</p>
            </div>
        `;
    }
}

// Initialize the app
const weatherApp = new WeatherApp();