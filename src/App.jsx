import React, { Component } from "react";
import axios from "axios";
import "./index.css"; // Your new CSS file

const api = "https://api.themoviedb.org/3";
const apiKey = "api_key=8baba8ab6b8bbe247645bcae7df63d0d";

class App extends Component {
  constructor() {
    super();
    this.state = {
      lang: "en-US",
      query: "",
      tips: [],
      loading: false,
    };
  }

  get = async (query) => {
    this.setState({ tips: [] });

    if (!query) return;

    const lang = `&language=${this.state.lang}`;
    const url = `${api}/search/movie?${apiKey}${lang}&query=${query}`;

    let films;

    await axios
      .get(url)
      .then((res) => (films = res.data))
      .catch((err) => console.log(err.response));

    if (!films || !films.results) return;

    this.setState({ tips: films.results });
  };

  input = (e) => {
    this.setState({ query: e.target.value });
    this.get(e.target.value);
  };

  getFilm = async (e) => {
    this.setState({ loading: true });

    const id = this.state.tips.find(
      (item) => item.title === e.target.innerText
    )?.id;

    if (!id) return;

    const lang = `&language=${this.state.lang}`;
    const url = `${api}/movie/${id}?${apiKey}${lang}`;

    await axios
      .get(url)
      .then((res) => console.log("FILM >>>", res.data))
      .catch((err) => console.log(err.response));

    setTimeout(() => this.setState({ loading: false }), 500);
  };

  chooseLang = async (e) => {
    await this.setState({ lang: e.target.title });
    await this.get(this.state.query);
  };

  render() {
    const langs = [
      { title: "ru-RU", value: "ru-RU" },
      { title: "en-US", value: "en-US" },
      { title: "uk", value: "uk" },
    ];

    const loaded = (
      <div className="App">
        <ul className="Langs">
          {langs.map((item) => (
            <li
              key={item.title}
              title={item.title}
              className={this.state.lang === item.title ? "active" : ""}
              onClick={this.chooseLang}
            >
              {item.title}
            </li>
          ))}
        </ul>
        
        <div className="search-container">
          <input
            type="text"
            value={this.state.query}
            onChange={this.input}
            placeholder="Search for movies..."
          />
        </div>
        
        <div className="tips-section">
          <h2>Movie Results</h2>
          <div className="TipsGrid">
            {this.state.tips.map((item) => {
              const backdropUrl = item.backdrop_path
                ? `https://image.tmdb.org/t/p/original${item.backdrop_path}`
                : null;
              const posterUrl = item.poster_path
                ? `https://image.tmdb.org/t/p/original${item.poster_path}`
                : null;

              return (
                <div
                  className="TipBox"
                  key={item.id}
                >
                  {backdropUrl ? (
                    <img src={backdropUrl} alt={item.title} />
                  ) : (
                    <div className="NoImage">No Image Available</div>
                  )}
                  <div className="TipInfo">
                    <h3>{item.title}</h3>
                    <p><strong>Year:</strong> {item.release_date ? item.release_date.slice(0, 4) : "N/A"}</p>
                    <p><strong>Language:</strong> {item.original_language}</p>
                    <p><strong>Rating:</strong> {item.vote_average}/10</p>
                    {item.overview && (
                      <p><strong>Overview:</strong> {item.overview.slice(0, 100)}...</p>
                    )}
                    {backdropUrl && (
                      <p><strong>Banner URL:</strong> <a href={backdropUrl} target="_blank" rel="noopener noreferrer">{backdropUrl}</a></p>
                    )}
                    {posterUrl && (
                      <p><strong>Poster URL:</strong> <a href={posterUrl} target="_blank" rel="noopener noreferrer">{posterUrl}</a></p>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    );

    const loading = <div className="loading">Searching for movies</div>;

    return <div>{this.state.loading ? loading : loaded}</div>;
  }
}

export default App;