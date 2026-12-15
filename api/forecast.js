import axios from 'axios'

export default async function handler(req, res) {
  const API_KEY = process.env.OPENWEATHER_API_KEY
  if (!API_KEY) {
    return res
      .status(500)
      .json({error: 'OPENWEATHER_API_KEY is not configured'})
  }

  const {latlong} = req.query || {}
  const [lat, long] = latlong ? latlong.split(',') : []
  if (!lat || !long || Number.isNaN(Number(lat)) || Number.isNaN(Number(long))) {
    return res
      .status(400)
      .json({error: 'latlong query parameter must be in the form "lat,long"'})
  }

  const url = `https://api.openweathermap.org/data/3.0/onecall?lat=${lat}&lon=${long}&exclude=minutely&units=imperial&appid=${API_KEY}`

  try {
    const {data} = await axios.get(url)
    return res.status(200).json(data)
  } catch (err) {
    const status = err.response?.status ?? 500
    const message =
      err.response?.data?.message ||
      err.message ||
      'Something went wrong! Please try again later.'
    return res.status(status).json({error: message})
  }
}
