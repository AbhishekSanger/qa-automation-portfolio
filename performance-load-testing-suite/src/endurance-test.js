import http from 'k6/http';

export const options = {
  vus: 30,
  duration: '5m',
  thresholds: {
    http_req_failed: ['rate<0.01'],
    http_req_duration: ['p(95)<700']
  }
};

export default function () {
  http.get('https://example.test/api/orders');
}
