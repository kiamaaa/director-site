import axios from "axios";

const BASEURL = "http://localhost:3001";

export const api = {
  getAllDirectors: () => axios.get(`${BASEURL}/directors`),
  getDirectors: () => axios.get(`${BASEURL}/directors`),
  getDirectorsbyID: (id) => axios.get(`${BASEURL}/directors/${id}`),
  updateDirectors: (id, updatedDirectors) => axios.put(`${BASEURL}/directors/${id}`, updatedDirectors),
  newDirectors: (newDirector) => axios.post(`${BASEURL}/directors`, newDirector),
  deleteDirectors: (id) => axios.delete(`${BASEURL}/directors/${id}`),
  getDirectorById: (id) => axios.get(`${BASEURL}/directors/${id}`),
  
  updateMovie: async (directorId, updatedMovie) => {
    const response = await axios.get(`${BASEURL}/directors/${directorId}`);
    const director = response.data;
    const updatedMovies = director.movies.map(movie => 
      movie.id === updatedMovie.id ? updatedMovie : movie
    );
    return axios.put(`${BASEURL}/directors/${directorId}`, {
      ...director,
      movies: updatedMovies
    });
  },

  deleteMovie: async (directorId, movieId) => {
    const response = await axios.get(`${BASEURL}/directors/${directorId}`);
    const director = response.data;
    const updatedMovies = director.movies.filter(movie => movie.id !== movieId);
    return axios.put(`${BASEURL}/directors/${directorId}`, {
      ...director,
      movies: updatedMovies
    });
  }
};