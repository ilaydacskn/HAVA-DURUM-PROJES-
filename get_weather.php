<?php
$city = $_GET['city'] ?? 'ankara';

$curl = curl_init();
curl_setopt_array($curl, [
  CURLOPT_URL => "https://api.collectapi.com/weather/getWeather?data.lang=tr&data.city=" . urlencode($city),
  CURLOPT_RETURNTRANSFER => true,
  CURLOPT_HTTPHEADER => [
    "authorization: apikey 1P7pbvlMHX8JIR88IF1wAv:4DDAdhnOmIuACkim473NfE",
    "content-type: application/json"
  ],
]);

$response = curl_exec($curl);
curl_close($curl);

$data = json_decode($response, true);


$currentTemp = null;

if (isset($data['current']['temp'])) {
  $currentTemp = $data['current']['temp'];
} elseif (isset($data['result'][0]['current']['temp'])) {
  $currentTemp = $data['result'][0]['current']['temp'];
} elseif (isset($data['result'][0]['temp'])) {
  $currentTemp = $data['result'][0]['temp'];
}

$data['currentTemp'] = $currentTemp;

header('Content-Type: application/json');
echo json_encode($data);
?>
