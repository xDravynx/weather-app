export default function Metrics({ current }) {
  return (
    <dl>
      <div><dt>Humidity</dt><dd>{current.relative_humidity_2m}%</dd></div>
      <div><dt>Wind</dt><dd>{Math.round(current.wind_speed_10m)} km/h</dd></div>
      <div><dt>Pressure</dt><dd>{Math.round(current.pressure_msl)} hPa</dd></div>
    </dl>
  );
}
