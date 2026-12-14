import http from 'k6/http';
import { check } from 'k6';

export const options = {
  stages: [
    { duration: '30s', target: 2000 },
    { duration: '2m', target: 7650 }, //
    { duration: '30s', target: 0 },
  ],
  noConnectionReuse: false,
};

export default function () {
  let res = http.get('http://127.0.0.1:8080', {
    headers: { 'Connection': 'keep-alive' },
  });
  
  check(res, {
    'status 200': (r) => r.status === 200,
    'payload completo': (r) => r.body.length > 60000,
  });
}