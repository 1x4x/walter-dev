# 🐱 walters.nu · Walter Schötz

A Swedish and English portfolio of my C# and .NET projects. Open a project, try one of its features, then follow **View code** to the C# or Razor file behind it.

![Portfolio home page in Swedish with a pixel-art cat coding by the Stockholm waterfront](docs/screenshots/walter-home.jpg)

## 🧩 Explore the projects

The portfolio runs on HTML, CSS and JavaScript. The demos run locally in your browser and use sample data. Each project has its own .NET repository.

| Project | Try it in the portfolio | Technology |
| --- | --- | --- |
| [Walter Happy CMS](https://github.com/1x4x/walter-happy-cms) | Reorder page blocks by dragging or using the move buttons. | Blazor, .NET 10, JSON |
| [Movie API](https://github.com/1x4x/21-walter-movieapi) | Filter two sample films by year and see the matching API request. | ASP.NET Core, EF Core, SQLite |
| [FOODI Food Admin](https://github.com/1x4x/walter.nu-foodadmin) | Switch between three themes for a restaurant menu. | ASP.NET Core MVC, JSON |
| [Calendar API](https://github.com/1x4x/20-webapi-ef-fluentapi) | Look up a Swedish name day in the project's 628 entries. | ASP.NET Core, JSON |
| [Clean Architecture](https://github.com/1x4x/30-clean-architecture) | Try confirming an empty order, add an item and confirm again. | C#, .NET 8, xUnit |
| [Product API](https://github.com/1x4x/2000-product-webapi) | Change the number of reserved items to see when the stock alert appears. | ASP.NET Core, EF Core, MySQL |

### 📦 When should a shop reorder?

With 60 items on hand and 40 reserved, 20 are available. That reaches the reorder threshold of 20% of the target stock of 100. Move the slider to 39 reservations and the alert clears.

![Product API demo showing a reorder recommendation for 80 units](docs/screenshots/walter-stock.jpg)

## 🚀 Run locally

With Git and Python 3 installed, run the following commands in PowerShell.

```powershell
git clone https://github.com/1x4x/walter-dev.git
Set-Location walter-dev
py -m http.server 8000 --bind 127.0.0.1
```

On macOS or Linux, enter the cloned directory and run `python3 -m http.server 8000 --bind 127.0.0.1`.

Open [Swedish](http://127.0.0.1:8000/) or [English](http://127.0.0.1:8000/?lang=en). Use the local server so the calendar can load its JSON file. No package installation or database setup is required.

## 🛠️ Edit the site

- [index.html](index.html) contains the page structure, navigation and bilingual introduction.
- [app.js](app.js) contains the six projects, demos, filters and language switch.
- [style.css](style.css) controls the responsive layout, dark theme and reduced motion settings.
- [assets](assets) contains the illustrations, fonts, font licences and a compact copy of the [name day data](https://github.com/1x4x/20-webapi-ef-fluentapi/blob/main/Data/namedays.seed.json).

The contact section opens a GitHub issue for the selected project. Published issues are public. Keep personal contact details out of them.
