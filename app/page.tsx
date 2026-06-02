"use client";

import React, { useState, useEffect, useRef } from "react";
import {
  Sun,
  SunDim,
  Moon,
  Cloud,
  CloudSun,
  CloudMoon,
  CloudRain,
  CloudDrizzle,
  CloudSnow,
  CloudLightning,
  CloudFog,
  Wind,
  Droplets,
  Navigation,
  Search,
  MapPin,
  Compass,
  Thermometer,
  Calendar,
  Clock,
  HelpCircle,
  Sunset,
  Sunrise,
  RotateCw
} from "lucide-react";

// --- WMO Weather Codes and Configs ---
interface WeatherConfig {
  label: string;
  icon: React.ComponentType<any>;
  theme: string;
  gradient: string;
  glassBorder: string;
  accentColor: string;
  bgGlow: string;
}

function getWeatherConfig(code: number, isDay: boolean = true): WeatherConfig {
  if (!isDay) {
    if (code === 0) {
      return {
        label: "Clear Night",
        icon: Moon,
        theme: "night",
        gradient: "from-slate-950 via-indigo-950 to-slate-900",
        glassBorder: "border-indigo-500/20",
        accentColor: "text-indigo-400",
        bgGlow: "bg-indigo-500/5"
      };
    } else if (code <= 3) {
      return {
        label: "Partly Cloudy",
        icon: CloudMoon,
        theme: "night",
        gradient: "from-slate-950 via-slate-900 to-zinc-900",
        glassBorder: "border-slate-500/25",
        accentColor: "text-indigo-300",
        bgGlow: "bg-slate-500/5"
      };
    } else if (code === 45 || code === 48) {
      return {
        label: "Foggy Night",
        icon: CloudFog,
        theme: "night",
        gradient: "from-zinc-950 via-slate-900 to-zinc-900",
        glassBorder: "border-zinc-500/20",
        accentColor: "text-zinc-400",
        bgGlow: "bg-zinc-500/5"
      };
    } else if ([51, 53, 55, 61, 63, 65, 80, 81, 82].includes(code)) {
      return {
        label: "Rainy Night",
        icon: CloudMoonRain || CloudRain,
        theme: "rainy",
        gradient: "from-slate-950 via-slate-900 to-blue-950",
        glassBorder: "border-blue-500/20",
        accentColor: "text-blue-400",
        bgGlow: "bg-blue-500/5"
      };
    } else if ([95, 96, 99].includes(code)) {
      return {
        label: "Stormy Night",
        icon: CloudLightning,
        theme: "stormy",
        gradient: "from-slate-950 via-purple-950 to-slate-950",
        glassBorder: "border-purple-500/25",
        accentColor: "text-purple-400",
        bgGlow: "bg-purple-500/5"
      };
    } else {
      return {
        label: "Snowy Night",
        icon: CloudSnow,
        theme: "snowy",
        gradient: "from-slate-950 via-slate-900 to-sky-950",
        glassBorder: "border-sky-500/20",
        accentColor: "text-sky-300",
        bgGlow: "bg-sky-500/5"
      };
    }
  }

  // Day themes
  switch (code) {
    case 0:
      return {
        label: "Sunny",
        icon: Sun,
        theme: "sunny",
        gradient: "from-amber-500/10 via-orange-500/5 to-transparent dark:from-amber-950/20 dark:via-zinc-950 dark:to-black",
        glassBorder: "border-amber-500/25 dark:border-amber-500/10",
        accentColor: "text-amber-500",
        bgGlow: "bg-amber-500/5"
      };
    case 1:
      return {
        label: "Mainly Clear",
        icon: SunDim,
        theme: "sunny",
        gradient: "from-yellow-500/10 via-amber-500/5 to-transparent dark:from-yellow-950/15 dark:via-zinc-950 dark:to-black",
        glassBorder: "border-yellow-500/20 dark:border-yellow-500/10",
        accentColor: "text-yellow-500",
        bgGlow: "bg-yellow-500/5"
      };
    case 2:
      return {
        label: "Partly Cloudy",
        icon: CloudSun,
        theme: "cloudy",
        gradient: "from-sky-500/10 via-blue-500/5 to-transparent dark:from-sky-950/15 dark:via-zinc-950 dark:to-black",
        glassBorder: "border-sky-500/20 dark:border-sky-500/10",
        accentColor: "text-sky-400",
        bgGlow: "bg-sky-500/5"
      };
    case 3:
      return {
        label: "Overcast",
        icon: Cloud,
        theme: "cloudy",
        gradient: "from-zinc-500/10 via-slate-500/5 to-transparent dark:from-zinc-900/20 dark:via-zinc-950 dark:to-black",
        glassBorder: "border-zinc-500/15 dark:border-zinc-550/10",
        accentColor: "text-zinc-400",
        bgGlow: "bg-zinc-500/5"
      };
    case 45:
    case 48:
      return {
        label: "Foggy",
        icon: CloudFog,
        theme: "cloudy",
        gradient: "from-slate-300/10 via-slate-400/5 to-transparent dark:from-slate-900/15 dark:via-zinc-950 dark:to-black",
        glassBorder: "border-slate-300/15 dark:border-slate-800/15",
        accentColor: "text-slate-400",
        bgGlow: "bg-slate-500/5"
      };
    case 51:
    case 53:
    case 55:
      return {
        label: "Drizzle",
        icon: CloudDrizzle,
        theme: "rainy",
        gradient: "from-blue-400/10 via-sky-500/5 to-transparent dark:from-blue-950/15 dark:via-zinc-950 dark:to-black",
        glassBorder: "border-blue-400/20 dark:border-blue-950/10",
        accentColor: "text-blue-400",
        bgGlow: "bg-blue-400/5"
      };
    case 61:
    case 63:
    case 65:
      return {
        label: "Rain",
        icon: CloudRain,
        theme: "rainy",
        gradient: "from-blue-500/15 via-indigo-500/5 to-transparent dark:from-blue-950/25 dark:via-zinc-950 dark:to-black",
        glassBorder: "border-blue-500/20 dark:border-blue-500/10",
        accentColor: "text-blue-500",
        bgGlow: "bg-blue-500/5"
      };
    case 66:
    case 67:
      return {
        label: "Freezing Rain",
        icon: CloudSnow,
        theme: "snowy",
        gradient: "from-sky-300/10 via-blue-500/5 to-transparent dark:from-sky-950/15 dark:via-zinc-950 dark:to-black",
        glassBorder: "border-sky-300/15 dark:border-sky-950/15",
        accentColor: "text-sky-400",
        bgGlow: "bg-sky-300/5"
      };
    case 71:
    case 73:
    case 75:
    case 77:
      return {
        label: "Snowing",
        icon: CloudSnow,
        theme: "snowy",
        gradient: "from-sky-100/20 via-slate-100/10 to-transparent dark:from-slate-900/25 dark:via-zinc-950 dark:to-black",
        glassBorder: "border-slate-200/20 dark:border-slate-800/20",
        accentColor: "text-sky-300",
        bgGlow: "bg-sky-100/5"
      };
    case 80:
    case 81:
    case 82:
      return {
        label: "Rain Showers",
        icon: CloudRain, // standard icon fallback
        theme: "rainy",
        gradient: "from-blue-400/15 via-sky-400/5 to-transparent dark:from-blue-950/20 dark:via-zinc-950 dark:to-black",
        glassBorder: "border-blue-400/20 dark:border-blue-500/10",
        accentColor: "text-sky-400",
        bgGlow: "bg-blue-400/5"
      };
    case 85:
    case 86:
      return {
        label: "Snow Showers",
        icon: CloudSnow,
        theme: "snowy",
        gradient: "from-sky-200/10 via-sky-300/5 to-transparent dark:from-sky-950/15 dark:via-zinc-950 dark:to-black",
        glassBorder: "border-sky-300/15 dark:border-sky-500/10",
        accentColor: "text-sky-300",
        bgGlow: "bg-sky-300/5"
      };
    case 95:
    case 96:
    case 99:
      return {
        label: "Thunderstorm",
        icon: CloudLightning,
        theme: "stormy",
        gradient: "from-purple-500/10 via-violet-500/5 to-transparent dark:from-purple-950/20 dark:via-zinc-950 dark:to-black",
        glassBorder: "border-purple-500/20 dark:border-purple-500/10",
        accentColor: "text-purple-400",
        bgGlow: "bg-purple-500/5"
      };
    default:
      return {
        label: "Unknown",
        icon: HelpCircle,
        theme: "neutral",
        gradient: "from-zinc-500/5 to-transparent dark:from-zinc-950 dark:to-black",
        glassBorder: "border-zinc-500/15",
        accentColor: "text-zinc-400",
        bgGlow: "bg-zinc-500/5"
      };
  }
}

// Special check for fallback component since we can have custom composition
const CloudMoonRain: React.ComponentType<any> = (props) => (
  <div className="relative">
    <CloudMoon {...props} />
  </div>
);

// Helpers
function getWindDirection(deg: number): string {
  const directions = ["N", "NNE", "NE", "ENE", "E", "ESE", "SE", "SSE", "S", "SSW", "SW", "WSW", "W", "WNW", "NW", "NNW"];
  const index = Math.round(deg / 22.5) % 16;
  return directions[index];
}

function getUVLevel(uv: number): { text: string; color: string } {
  if (uv <= 2) return { text: "Low", color: "text-green-500 bg-green-500/10 border-green-500/20" };
  if (uv <= 5) return { text: "Moderate", color: "text-yellow-500 bg-yellow-500/10 border-yellow-500/20" };
  if (uv <= 7) return { text: "High", color: "text-orange-500 bg-orange-500/10 border-orange-500/20" };
  if (uv <= 10) return { text: "Very High", color: "text-red-500 bg-red-500/10 border-red-500/20" };
  return { text: "Extreme", color: "text-purple-500 bg-purple-500/10 border-purple-500/20" };
}

interface Suggestion {
  name: string;
  country: string;
  admin1?: string;
  latitude: number;
  longitude: number;
}

export default function Home() {
  const [mounted, setMounted] = useState(false);
  
  // State
  const [searchQuery, setSearchQuery] = useState("");
  const [suggestions, setSuggestions] = useState<Suggestion[]>([]);
  const [loadingSuggestions, setLoadingSuggestions] = useState(false);
  const [showSuggestions, setShowSuggestions] = useState(false);
  
  const [weatherData, setWeatherData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [locationName, setLocationName] = useState("");
  const [unit, setUnit] = useState<"C" | "F">("C");
  const [detectingLocation, setDetectingLocation] = useState(false);

  // Persistent Local Weather State
  const [localWeatherData, setLocalWeatherData] = useState<any>(null);
  const [localLocationName, setLocalLocationName] = useState("");
  const [localLoading, setLocalLoading] = useState(false);

  // Geolocation Permission & Modal States
  const [showPermissionModal, setShowPermissionModal] = useState(false);
  const [permissionState, setPermissionState] = useState<'granted' | 'prompt' | 'denied' | 'checking'>('checking');

  const autocompleteRef = useRef<HTMLDivElement>(null);

  // Mount logic: Query geolocation permissions and handle prompts
  useEffect(() => {
    setMounted(true);

    if (typeof window !== "undefined" && navigator.permissions) {
      navigator.permissions.query({ name: 'geolocation' }).then((status) => {
        setPermissionState(status.state);
        
        if (status.state === 'granted') {
          handleGetLocation();
          setShowPermissionModal(false);
        } else {
          // If prompt or denied, open modal on reload and load default city
          setShowPermissionModal(true);
          fetchWeather(51.5074, -0.1278, "London, United Kingdom");
        }

        // Listen for user changes in browser permissions settings
        status.onchange = () => {
          setPermissionState(status.state);
          if (status.state === 'granted') {
            handleGetLocation();
            setShowPermissionModal(false);
          } else if (status.state === 'denied') {
            setShowPermissionModal(true);
          }
        };
      }).catch((err) => {
        console.warn("Permissions query failed, falling back:", err);
        setPermissionState('prompt');
        setShowPermissionModal(true);
        handleGetLocation();
      });
    } else {
      setPermissionState('prompt');
      setShowPermissionModal(true);
      handleGetLocation();
    }
  }, []);

  // Fetch weather coordinates helper
  const fetchWeather = async (lat: number, lon: number, displayName?: string, keepError: boolean = false) => {
    setLoading(true);
    if (!keepError) {
      setError(null);
    }
    try {
      let resolvedName = displayName;
      if (!resolvedName) {
        // Attempt reverse geocoding via free client API
        try {
          const geoRes = await fetch(
            `https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${lat}&longitude=${lon}&localityLanguage=en`
          );
          if (geoRes.ok) {
            const geoData = await geoRes.json();
            const city = geoData.city || geoData.locality || geoData.principalSubdivision || "Current Location";
            const country = geoData.countryName || "";
            resolvedName = country ? `${city}, ${country}` : city;
          }
        } catch {
          resolvedName = `Coordinates (${lat.toFixed(2)}, ${lon.toFixed(2)})`;
        }
      }

      setLocationName(resolvedName || "Current Location");

      // Fetch open-meteo forecast
      const res = await fetch(
        `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,relative_humidity_2m,apparent_temperature,is_day,precipitation,rain,showers,snowfall,weather_code,wind_speed_10m,wind_direction_10m&hourly=temperature_2m,weather_code,precipitation_probability&daily=weather_code,temperature_2m_max,temperature_2m_min,sunrise,sunset,uv_index_max&timezone=auto`
      );

      if (!res.ok) throw new Error("Failed to load weather forecast details.");
      const data = await res.json();
      setWeatherData(data);
    } catch (err: any) {
      setError(err.message || "An unexpected error occurred.");
    } finally {
      setLoading(false);
    }
  };

  // Fetch both local and active weather coordinates helper
  const fetchLocalAndMainWeather = async (lat: number, lon: number) => {
    setLoading(true);
    setLocalLoading(true);
    setError(null);
    try {
      let resolvedName = "";
      try {
        const geoRes = await fetch(
          `https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${lat}&longitude=${lon}&localityLanguage=en`
        );
        if (geoRes.ok) {
          const geoData = await geoRes.json();
          const city = geoData.city || geoData.locality || geoData.principalSubdivision || "Current Location";
          const country = geoData.countryName || "";
          resolvedName = country ? `${city}, ${country}` : city;
        }
      } catch {
        resolvedName = `Coordinates (${lat.toFixed(2)}, ${lon.toFixed(2)})`;
      }

      setLocationName(resolvedName);
      setLocalLocationName(resolvedName);

      const res = await fetch(
        `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,relative_humidity_2m,apparent_temperature,is_day,precipitation,rain,showers,snowfall,weather_code,wind_speed_10m,wind_direction_10m&hourly=temperature_2m,weather_code,precipitation_probability&daily=weather_code,temperature_2m_max,temperature_2m_min,sunrise,sunset,uv_index_max&timezone=auto`
      );

      if (!res.ok) throw new Error("Failed to load weather forecast details.");
      const data = await res.json();
      setWeatherData(data);
      setLocalWeatherData(data);
    } catch (err: any) {
      setError(err.message || "An unexpected error occurred.");
    } finally {
      setLoading(false);
      setLocalLoading(false);
      setDetectingLocation(false);
    }
  };

  const handleSelectLocalWeather = () => {
    if (localWeatherData && localLocationName) {
      setWeatherData(localWeatherData);
      setLocationName(localLocationName);
    }
  };

  // Autocomplete search handler
  useEffect(() => {
    if (searchQuery.trim().length < 2) {
      setSuggestions([]);
      return;
    }

    const delayDebounceFn = setTimeout(async () => {
      setLoadingSuggestions(true);
      try {
        const res = await fetch(
          `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(searchQuery)}&count=5&language=en&format=json`
        );
        if (res.ok) {
          const data = await res.json();
          if (data.results) {
            const items = data.results.map((r: any) => ({
              name: r.name,
              country: r.country || "",
              admin1: r.admin1 || "",
              latitude: r.latitude,
              longitude: r.longitude
            }));
            setSuggestions(items);
          } else {
            setSuggestions([]);
          }
        }
      } catch (err) {
        console.error("Geocoding fetch error:", err);
      } finally {
        setLoadingSuggestions(false);
      }
    }, 400);

    return () => clearTimeout(delayDebounceFn);
  }, [searchQuery]);

  // Click outside autocomplete to dismiss
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (autocompleteRef.current && !autocompleteRef.current.contains(event.target as Node)) {
        setShowSuggestions(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleGetLocation = () => {
    setDetectingLocation(true);
    setError(null);
    try {
      if (typeof window !== "undefined" && navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(
          (position) => {
            fetchLocalAndMainWeather(position.coords.latitude, position.coords.longitude);
          },
          (err) => {
            console.warn("Geolocation failure:", err);
            let message = "Location request failed. Showing default location (London).";
            if (err.code === 1) {
              setPermissionState('denied');
              message = "Location permission denied by browser. Showing default location (London). Please check your browser location permissions.";
            } else if (err.code === 2) {
              message = "Position unavailable (GPS signal failed). Showing default location (London).";
            } else if (err.code === 3) {
              message = "Location request timed out. Showing default location (London).";
            }
            setError(message);
            fetchWeather(51.5074, -0.1278, "London, United Kingdom", true);
            setDetectingLocation(false);
          },
          { timeout: 8000 }
        );
      } else {
        setError("Geolocation is not supported by your browser. Showing default location (London).");
        fetchWeather(51.5074, -0.1278, "London, United Kingdom", true);
        setDetectingLocation(false);
      }
    } catch (e: any) {
      console.error("Geolocation error:", e);
      setError(`Failed to invoke geolocation: ${e.message || "Unknown error"}. Showing London.`);
      fetchWeather(51.5074, -0.1278, "London, United Kingdom", true);
      setDetectingLocation(false);
    }
  };

  const handleSelectSuggestion = (s: Suggestion) => {
    const fullName = `${s.name}, ${s.admin1 ? s.admin1 + ", " : ""}${s.country}`;
    setSearchQuery("");
    setSuggestions([]);
    setShowSuggestions(false);
    fetchWeather(s.latitude, s.longitude, fullName);
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (suggestions.length > 0) {
      handleSelectSuggestion(suggestions[0]);
    } else if (searchQuery.trim().length > 0) {
      // Direct query fallback: trigger autocomplete search first index
      setLoadingSuggestions(true);
      fetch(
        `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(searchQuery)}&count=1&language=en&format=json`
      )
        .then((res) => res.json())
        .then((data) => {
          if (data.results && data.results[0]) {
            const r = data.results[0];
            const fullName = `${r.name}, ${r.admin1 ? r.admin1 + ", " : ""}${r.country}`;
            fetchWeather(r.latitude, r.longitude, fullName);
            setSearchQuery("");
            setSuggestions([]);
            setShowSuggestions(false);
          } else {
            setError(`Could not find a place named "${searchQuery}"`);
          }
        })
        .catch(() => setError("Failed to fetch location data"))
        .finally(() => setLoadingSuggestions(false));
    }
  };

  // Temperature Formatter
  const formatTemp = (celsius: number) => {
    if (unit === "F") {
      return Math.round((celsius * 9) / 5 + 32) + "°";
    }
    return Math.round(celsius) + "°";
  };

  // Weather config resolution
  const isDay = weatherData?.current?.is_day === 1;
  const weatherCode = weatherData?.current?.weather_code ?? 0;
  const config = getWeatherConfig(weatherCode, isDay);
  const CurrentIcon = config.icon;

interface HourlyForecastItem {
  time: string;
  temp: number;
  code: number;
  prob: number;
}

interface DailyForecastItem {
  date: string;
  code: number;
  maxTemp: number;
  minTemp: number;
}

  // Hourly Forecast filtering (next 24 hours starting now)
  const getHourlyForecast = (): HourlyForecastItem[] => {
    if (!weatherData?.hourly) return [];
    const now = new Date();
    
    // Find closest index to current time
    let closestIndex = weatherData.hourly.time.findIndex((t: string) => {
      const forecastTime = new Date(t);
      return forecastTime.getTime() >= now.getTime() - 30 * 60 * 1000;
    });

    if (closestIndex === -1) closestIndex = 0;

    return weatherData.hourly.time.slice(closestIndex, closestIndex + 24).map((timeStr: string, idx: number) => {
      const actualIdx = closestIndex + idx;
      return {
        time: timeStr,
        temp: weatherData.hourly.temperature_2m[actualIdx],
        code: weatherData.hourly.weather_code[actualIdx],
        prob: weatherData.hourly.precipitation_probability[actualIdx]
      };
    });
  };

  const hourlyForecast = getHourlyForecast();

  // Daily Forecast processing
  const getDailyForecast = (): DailyForecastItem[] => {
    if (!weatherData?.daily) return [];
    return weatherData.daily.time.map((timeStr: string, idx: number) => ({
      date: timeStr,
      code: weatherData.daily.weather_code[idx],
      maxTemp: weatherData.daily.temperature_2m_max[idx],
      minTemp: weatherData.daily.temperature_2m_min[idx]
    }));
  };

  const dailyForecast = getDailyForecast();

  // Calculate global min/max for daily forecast temperature bar indicator
  const getDailyMinMaxLimits = () => {
    if (!weatherData?.daily) return { min: 0, max: 100 };
    const minValues = weatherData.daily.temperature_2m_min;
    const maxValues = weatherData.daily.temperature_2m_max;
    return {
      min: Math.min(...minValues),
      max: Math.max(...maxValues)
    };
  };

  const dailyLimits = getDailyMinMaxLimits();

  // Helper to format hours (e.g. "12:00 PM" or "3 PM")
  const formatHourString = (isoString: string) => {
    const d = new Date(isoString);
    let hour = d.getHours();
    const ampm = hour >= 12 ? "PM" : "AM";
    hour = hour % 12;
    hour = hour ? hour : 12; // 0 should be 12
    return `${hour} ${ampm}`;
  };

  // Helper to format day name
  const formatDayName = (dateStr: string, index: number) => {
    if (index === 0) return "Today";
    const d = new Date(dateStr);
    return d.toLocaleDateString("en-US", { weekday: "short" });
  };

  // Render Skeletons / Loader while initial fetching
  const renderSkeleton = () => (
    <div className="flex flex-col items-center justify-center min-h-[500px] w-full animate-pulse-slow">
      <div className="relative">
        <div className="w-16 h-16 border-4 border-indigo-500/10 border-t-indigo-500 rounded-full animate-spin"></div>
        <div className="absolute inset-0 flex items-center justify-center">
          <RotateCw className="w-6 h-6 text-indigo-500 animate-spin-slow" />
        </div>
      </div>
      <p className="mt-6 text-sm text-zinc-400 font-medium tracking-wide">
        Gathering atmospheric metrics...
      </p>
    </div>
  );

  return (
    <div className={`min-h-screen flex flex-col items-center justify-start relative overflow-hidden transition-all duration-1000 bg-zinc-50 dark:bg-zinc-950 text-zinc-800 dark:text-zinc-200 py-10 px-4 sm:px-6 md:px-8`}>
      {/* Background Weather Gradient Accents */}
      {weatherData && (
        <div className={`absolute top-[-10%] left-[-10%] w-[120%] h-[50%] bg-gradient-to-b ${config.gradient} blur-[120px] -z-10 pointer-events-none opacity-80`} />
      )}

      <div className="w-full max-w-4xl flex flex-col gap-8 z-10 animate-fade-in-up">
        
        {/* TOP BAR: Title, Search, Unit Toggle */}
        <header className="flex flex-col sm:flex-row gap-4 items-center justify-between">
          <div className="flex items-center gap-3">
            <div className={`p-2.5 rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200/50 dark:border-zinc-800/80 shadow-md ${config.accentColor}`}>
              {weatherData ? <CurrentIcon className="w-6 h-6 animate-float" /> : <Sun className="w-6 h-6" />}
            </div>
            <div>
              <h1 className="text-xl font-bold tracking-tight text-zinc-900 dark:text-white">
                Kaalaavasta
              </h1>
              <p className="text-xs text-zinc-500 dark:text-zinc-400">Atmospheric Context</p>
            </div>
          </div>

          <div className="flex items-center gap-2.5 w-full sm:w-auto">
            {/* Search input container */}
            <div ref={autocompleteRef} className="relative flex-1 sm:flex-none">
              <form onSubmit={handleSearchSubmit} className="relative">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => {
                    setSearchQuery(e.target.value);
                    setShowSuggestions(true);
                  }}
                  onFocus={() => setShowSuggestions(true)}
                  placeholder="Search city or region..."
                  className="w-full sm:w-64 pl-10 pr-4 py-2.5 rounded-full text-sm bg-white/70 dark:bg-zinc-900/60 border border-zinc-200 dark:border-zinc-800 focus:outline-none focus:ring-2 focus:ring-zinc-400/30 dark:focus:ring-zinc-700/50 transition-all shadow-sm backdrop-blur-md"
                />
                <Search className="w-4 h-4 text-zinc-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                
                {loadingSuggestions && (
                  <RotateCw className="w-3.5 h-3.5 text-zinc-400 animate-spin absolute right-3.5 top-1/2 -translate-y-1/2" />
                )}
              </form>

              {/* Suggestions dropdown */}
              {showSuggestions && suggestions.length > 0 && (
                <div className="absolute top-full left-0 right-0 mt-2 bg-white/95 dark:bg-zinc-900/95 border border-zinc-200 dark:border-zinc-800 rounded-2xl shadow-xl overflow-hidden backdrop-blur-xl z-50 animate-fade-in-up">
                  {suggestions.map((s, idx) => (
                    <button
                      key={idx}
                      onClick={() => handleSelectSuggestion(s)}
                      className="w-full text-left px-4 py-3 text-sm hover:bg-zinc-100 dark:hover:bg-zinc-850 flex items-center gap-2.5 border-b border-zinc-100 dark:border-zinc-800 last:border-b-0 transition-colors"
                    >
                      <MapPin className="w-3.5 h-3.5 text-zinc-400 flex-shrink-0" />
                      <div className="truncate">
                        <span className="font-medium text-zinc-900 dark:text-white">{s.name}</span>
                        {s.admin1 && <span className="text-zinc-500 text-xs ml-1">({s.admin1})</span>}
                        <span className="text-zinc-400 text-xs ml-1">, {s.country}</span>
                      </div>
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Current Location Button */}
            <button
              onClick={handleGetLocation}
              disabled={detectingLocation}
              className="px-4 py-2.5 rounded-full bg-white/70 dark:bg-zinc-900/60 border border-zinc-200 dark:border-zinc-800 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-all shadow-sm flex items-center gap-2 backdrop-blur-md text-xs font-semibold tracking-wide disabled:opacity-50"
            >
              <Navigation className={`w-3.5 h-3.5 ${detectingLocation ? "animate-pulse text-indigo-500" : ""}`} />
              <span>Use Location</span>
            </button>

            {/* C / F Unit Toggle */}
            <button
              onClick={() => setUnit(unit === "C" ? "F" : "C")}
              className="px-3.5 py-2.5 rounded-full bg-zinc-900 text-white dark:bg-white dark:text-black font-semibold text-xs transition-all shadow-sm hover:opacity-90 tracking-wide"
            >
              °{unit === "C" ? "F" : "C"}
            </button>
          </div>
        </header>

        {error && (
          <div className="p-4 bg-red-500/10 border border-red-500/20 rounded-2xl text-red-500 text-sm font-medium animate-fade-in-up flex items-center gap-2.5">
            <HelpCircle className="w-5 h-5 flex-shrink-0" />
            <span>{error}</span>
          </div>
        )}

        {loading ? (
          renderSkeleton()
        ) : (
          mounted && weatherData && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              
              {/* LEFT COLUMN: Current weather summary */}
              <div className="flex flex-col gap-6 md:col-span-1">
                {/* Local Weather persistent widget */}
                {localWeatherData && (
                  <div
                    onClick={handleSelectLocalWeather}
                    className={`p-4 rounded-2xl bg-white/40 dark:bg-zinc-900/35 border border-zinc-200/40 dark:border-zinc-800/40 backdrop-blur-md shadow-md cursor-pointer transition-all duration-300 flex items-center justify-between group hover:border-zinc-300 dark:hover:border-zinc-700 hover:bg-white/60 dark:hover:bg-zinc-900/50 ${
                      locationName === localLocationName ? "ring-2 ring-indigo-500/20 border-indigo-500/30" : ""
                    }`}
                  >
                    <div className="flex flex-col gap-1">
                      <div className="flex items-center gap-1.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                        <span className="text-[10px] font-bold text-zinc-400 dark:text-zinc-500 uppercase tracking-wider">Your Location</span>
                      </div>
                      <span className="text-sm font-bold text-zinc-900 dark:text-white truncate max-w-[150px] sm:max-w-[200px]">
                        {localLocationName}
                      </span>
                    </div>

                    <div className="flex items-center gap-3">
                      <div className="text-right">
                        <span className="text-lg font-extrabold text-zinc-900 dark:text-white">
                          {formatTemp(localWeatherData.current.temperature_2m)}
                        </span>
                        <p className="text-[10px] text-zinc-500 dark:text-zinc-400 font-medium">
                          {getWeatherConfig(localWeatherData.current.weather_code, localWeatherData.current.is_day === 1).label}
                        </p>
                      </div>
                      {React.createElement(getWeatherConfig(localWeatherData.current.weather_code, localWeatherData.current.is_day === 1).icon, {
                        className: `w-8 h-8 text-zinc-650 dark:text-zinc-350 transition-transform duration-500 group-hover:scale-110 ${
                          localWeatherData.current.weather_code === 0 && localWeatherData.current.is_day === 1 ? "animate-spin-slow text-amber-500" : "animate-float"
                        }`
                      })}
                    </div>
                  </div>
                )}

                {/* Main Glass Weather Card */}
                <div className={`p-6 rounded-3xl bg-white/50 dark:bg-zinc-900/40 border ${config.glassBorder} backdrop-blur-xl shadow-xl relative overflow-hidden flex flex-col justify-between h-[340px]`}>
                  {/* Subtle dynamic glow ring in the card bg */}
                  <div className={`absolute top-0 right-0 w-32 h-32 rounded-full filter blur-2xl opacity-30 ${config.bgGlow}`} />
                  
                  <div className="flex flex-col gap-1.5 z-10">
                    <div className="flex items-center gap-1.5 text-zinc-500 dark:text-zinc-400">
                      <MapPin className="w-3.5 h-3.5 text-zinc-400" />
                      <span className="text-xs font-semibold uppercase tracking-wider">{locationName}</span>
                    </div>
                    <span className="text-4xl font-extrabold text-zinc-900 dark:text-white tracking-tight mt-1">
                      {formatTemp(weatherData.current.temperature_2m)}
                    </span>
                  </div>

                  <div className="flex flex-col items-center justify-center my-2 z-10">
                    <CurrentIcon className={`w-28 h-28 ${weatherCode === 0 ? "animate-spin-slow text-amber-500" : "animate-float"} ${config.accentColor}`} />
                    <span className="text-base font-semibold text-zinc-800 dark:text-zinc-200 mt-2">
                      {config.label}
                    </span>
                  </div>

                  <div className="flex justify-between items-center text-sm border-t border-zinc-200/40 dark:border-zinc-800/40 pt-4 z-10">
                    <div className="flex items-center gap-1.5 text-zinc-650 dark:text-zinc-350">
                      <Thermometer className="w-4 h-4 text-zinc-450" />
                      <span>Feels: {formatTemp(weatherData.current.apparent_temperature)}</span>
                    </div>
                    <div className="text-zinc-500 dark:text-zinc-450 font-medium">
                      H: {formatTemp(weatherData.daily.temperature_2m_max[0])} &bull; L: {formatTemp(weatherData.daily.temperature_2m_min[0])}
                    </div>
                  </div>
                </div>

                {/* Quick metrics row */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="p-4 rounded-2xl bg-white/40 dark:bg-zinc-900/35 border border-zinc-200/40 dark:border-zinc-800/40 backdrop-blur-md shadow-md flex items-center gap-3">
                    <div className="p-2 rounded-xl bg-blue-500/10 text-blue-500">
                      <Droplets className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="text-xs text-zinc-500 dark:text-zinc-450">Humidity</p>
                      <p className="text-sm font-bold text-zinc-900 dark:text-white">{weatherData.current.relative_humidity_2m}%</p>
                    </div>
                  </div>

                  <div className="p-4 rounded-2xl bg-white/40 dark:bg-zinc-900/35 border border-zinc-200/40 dark:border-zinc-800/40 backdrop-blur-md shadow-md flex items-center gap-3">
                    <div className="p-2 rounded-xl bg-amber-500/10 text-amber-500">
                      <Wind className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="text-xs text-zinc-500 dark:text-zinc-450">Wind Speed</p>
                      <p className="text-sm font-bold text-zinc-900 dark:text-white">{weatherData.current.wind_speed_10m} km/h</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* CENTER/RIGHT COLUMNS: Forecast details & Metrics */}
              <div className="flex flex-col gap-6 md:col-span-2">
                {/* Hourly Forecast */}
                <div className="p-5 rounded-3xl bg-white/40 dark:bg-zinc-900/30 border border-zinc-200/40 dark:border-zinc-800/40 backdrop-blur-lg shadow-lg">
                  <div className="flex items-center gap-2 text-zinc-500 dark:text-zinc-400 mb-4">
                    <Clock className="w-4 h-4 text-zinc-400" />
                    <span className="text-xs font-bold uppercase tracking-wider">24-Hour Forecast</span>
                  </div>

                  <div className="flex gap-4 overflow-x-auto no-scrollbar pb-2">
                    {hourlyForecast.map((h, idx) => {
                      const HourIcon = getWeatherConfig(h.code, isDay).icon;
                      return (
                        <div
                          key={idx}
                          className="flex flex-col items-center justify-between min-w-[64px] p-3 rounded-2xl bg-white/50 dark:bg-zinc-900/50 border border-zinc-200/30 dark:border-zinc-800/30 hover:border-zinc-300 dark:hover:border-zinc-700 transition-all duration-300 shadow-sm"
                        >
                          <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-tight">
                            {idx === 0 ? "Now" : formatHourString(h.time)}
                          </span>
                          <HourIcon className="w-6 h-6 my-3 text-zinc-600 dark:text-zinc-350" />
                          <div className="flex flex-col items-center gap-0.5">
                            <span className="text-sm font-extrabold text-zinc-900 dark:text-white">
                              {formatTemp(h.temp)}
                            </span>
                            {h.prob > 0 && (
                              <span className="text-[9px] font-semibold text-blue-500 flex items-center">
                                {h.prob}%
                              </span>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* GRID: Detailed Metrics & 7-Day Forecast */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  
                  {/* Detailed Metric Cards */}
                  <div className="flex flex-col gap-4">
                    {/* UV Index card */}
                    <div className="p-4 rounded-2xl bg-white/40 dark:bg-zinc-900/30 border border-zinc-200/40 dark:border-zinc-800/40 backdrop-blur-md shadow-md flex flex-col justify-between h-[105px]">
                      <div className="flex items-center justify-between text-zinc-550 dark:text-zinc-400">
                        <span className="text-xs font-semibold uppercase tracking-wider">UV Index</span>
                        <Sun className="w-3.5 h-3.5 text-zinc-400" />
                      </div>
                      <div className="flex items-baseline gap-2 mt-1">
                        <span className="text-xl font-bold text-zinc-900 dark:text-white">
                          {weatherData.daily.uv_index_max[0].toFixed(1)}
                        </span>
                        <span className={`text-[10px] px-2 py-0.5 rounded-full border font-bold uppercase ${getUVLevel(weatherData.daily.uv_index_max[0]).color}`}>
                          {getUVLevel(weatherData.daily.uv_index_max[0]).text}
                        </span>
                      </div>
                      <div className="h-1 bg-zinc-200 dark:bg-zinc-800 rounded-full overflow-hidden mt-1.5">
                        <div
                          className="h-full bg-gradient-to-r from-green-400 via-yellow-400 to-red-500 rounded-full"
                          style={{ width: `${Math.min((weatherData.daily.uv_index_max[0] / 12) * 100, 100)}%` }}
                        />
                      </div>
                    </div>

                    {/* Wind Details with Compass card */}
                    <div className="p-4 rounded-2xl bg-white/40 dark:bg-zinc-900/30 border border-zinc-200/40 dark:border-zinc-800/40 backdrop-blur-md shadow-md flex justify-between items-center h-[105px]">
                      <div className="flex flex-col justify-between h-full flex-1">
                        <span className="text-xs font-semibold uppercase tracking-wider text-zinc-550 dark:text-zinc-400">Wind Direction</span>
                        <div>
                          <p className="text-lg font-bold text-zinc-900 dark:text-white">
                            {getWindDirection(weatherData.current.wind_direction_10m)}
                          </p>
                          <p className="text-[10px] text-zinc-450 mt-0.5">
                            Heading at {weatherData.current.wind_direction_10m}°
                          </p>
                        </div>
                      </div>
                      <div className="relative w-14 h-14 rounded-full border border-zinc-200 dark:border-zinc-800 flex items-center justify-center bg-zinc-50 dark:bg-zinc-900/60 shadow-inner">
                        <Compass className="w-5 h-5 text-zinc-300" />
                        <span className="absolute top-1 text-[8px] font-bold text-zinc-400">N</span>
                        <div
                          className="absolute w-1 h-8 bg-indigo-500 origin-center rounded-full transition-transform duration-500"
                          style={{ transform: `rotate(${weatherData.current.wind_direction_10m}deg)` }}
                        >
                          <div className="w-2.5 h-2.5 bg-indigo-600 rounded-full border border-white dark:border-black absolute -top-1 -left-[3px] shadow" />
                        </div>
                      </div>
                    </div>

                    {/* Sunrise & Sunset card */}
                    <div className="p-4 rounded-2xl bg-white/40 dark:bg-zinc-900/30 border border-zinc-200/40 dark:border-zinc-800/40 backdrop-blur-md shadow-md flex flex-col justify-between h-[105px]">
                      <div className="flex items-center justify-between text-zinc-550 dark:text-zinc-400">
                        <span className="text-xs font-semibold uppercase tracking-wider">Astro Cycle</span>
                        <Sunset className="w-3.5 h-3.5 text-zinc-400" />
                      </div>
                      <div className="grid grid-cols-2 gap-2 mt-2">
                        <div className="flex items-center gap-2">
                          <Sunrise className="w-4 h-4 text-amber-500" />
                          <div>
                            <p className="text-[9px] text-zinc-450 uppercase font-semibold">Sunrise</p>
                            <p className="text-xs font-bold text-zinc-900 dark:text-white">
                              {new Date(weatherData.daily.sunrise[0]).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                            </p>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <Sunset className="w-4 h-4 text-indigo-400" />
                          <div>
                            <p className="text-[9px] text-zinc-450 uppercase font-semibold">Sunset</p>
                            <p className="text-xs font-bold text-zinc-900 dark:text-white">
                              {new Date(weatherData.daily.sunset[0]).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* 7-Day Forecast */}
                  <div className="p-5 rounded-2xl bg-white/40 dark:bg-zinc-900/30 border border-zinc-200/40 dark:border-zinc-800/40 backdrop-blur-lg shadow-md flex flex-col justify-between">
                    <div className="flex items-center gap-2 text-zinc-550 dark:text-zinc-400 mb-3.5">
                      <Calendar className="w-4 h-4 text-zinc-400" />
                      <span className="text-xs font-bold uppercase tracking-wider">7-Day Forecast</span>
                    </div>

                    <div className="flex flex-col gap-2.5">
                      {dailyForecast.map((day, idx) => {
                        const DayIcon = getWeatherConfig(day.code, true).icon;
                        
                        // Calculate percentage markers for temperature bar
                        const globalRange = dailyLimits.max - dailyLimits.min;
                        const leftPercent = globalRange > 0 ? ((day.minTemp - dailyLimits.min) / globalRange) * 100 : 0;
                        const widthPercent = globalRange > 0 ? ((day.maxTemp - day.minTemp) / globalRange) * 100 : 100;

                        return (
                          <div key={idx} className="flex items-center justify-between text-xs py-1 border-b border-zinc-200/20 dark:border-zinc-800/20 last:border-b-0">
                            <span className="w-10 font-medium text-zinc-600 dark:text-zinc-400 text-left">
                              {formatDayName(day.date, idx)}
                            </span>
                            
                            <div className="flex items-center justify-center w-8">
                              <DayIcon className="w-4.5 h-4.5 text-zinc-650 dark:text-zinc-350" />
                            </div>

                            <div className="flex items-center gap-2 text-right">
                              <span className="w-7 font-bold text-zinc-500 dark:text-zinc-500">
                                {formatTemp(day.minTemp)}
                              </span>
                              
                              {/* Temp Bar */}
                              <div className="relative h-1.5 w-16 bg-zinc-200/60 dark:bg-zinc-800/80 rounded-full overflow-hidden">
                                <div
                                  className="absolute h-full rounded-full bg-gradient-to-r from-blue-400 to-amber-400"
                                  style={{ left: `${leftPercent}%`, width: `${widthPercent}%` }}
                                />
                              </div>

                              <span className="w-7 font-bold text-zinc-800 dark:text-zinc-250">
                                {formatTemp(day.maxTemp)}
                              </span>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                  
                </div>

              </div>

            </div>
          )
        )}
      </div>

      <footer className="mt-16 text-center text-[10px] font-bold text-zinc-400 dark:text-zinc-500 uppercase tracking-widest pointer-events-none">
        Powered by Open-Meteo &bull; Designed elegantly
      </footer>

      {/* Geolocation Access Custom Modal */}
      {showPermissionModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-zinc-950/80 backdrop-blur-md animate-fade-in-up">
          <div className="bg-white dark:bg-zinc-900 border border-zinc-200/50 dark:border-zinc-800/80 rounded-3xl p-6 max-w-sm w-full shadow-2xl text-center flex flex-col items-center gap-4 animate-fade-in-up">
            <div className={`p-4 rounded-full bg-indigo-500/10 text-indigo-500 animate-pulse`}>
              <Navigation className="w-8 h-8" />
            </div>
            
            <h3 className="text-lg font-bold text-zinc-900 dark:text-white">
              {permissionState === 'denied' ? "Location Access Blocked" : "Enable Location Access"}
            </h3>
            
            <p className="text-xs text-zinc-500 dark:text-zinc-450 leading-relaxed">
              {permissionState === 'denied' 
                ? "It looks like location access is currently blocked in your browser. To show your local weather, please click the lock/settings icon in your browser address bar and set Location to 'Allow', then click retry."
                : "Kaalaavasta works best with location details. Enable access to display your local weather, hourly forecast, and atmospheric metrics automatically."
              }
            </p>
            
            <div className="flex flex-col gap-2.5 w-full mt-2">
              <button
                onClick={() => {
                  handleGetLocation();
                }}
                className="w-full py-2.5 rounded-full bg-zinc-900 text-white dark:bg-white dark:text-black font-semibold text-xs transition-all hover:opacity-90 shadow-md flex items-center justify-center gap-2 cursor-pointer"
              >
                <Navigation className="w-3.5 h-3.5" />
                <span>{permissionState === 'denied' ? "Retry / Refresh Access" : "Enable Location"}</span>
              </button>
              
              <button
                onClick={() => {
                  setShowPermissionModal(false);
                  if (!weatherData) {
                    fetchWeather(51.5074, -0.1278, "London, United Kingdom");
                  }
                }}
                className="w-full py-2.5 rounded-full bg-transparent border border-zinc-200 dark:border-zinc-800 text-zinc-650 dark:text-zinc-400 font-semibold text-xs transition-all hover:bg-zinc-50 dark:hover:bg-zinc-850 cursor-pointer"
              >
                Use Default Location (London)
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
