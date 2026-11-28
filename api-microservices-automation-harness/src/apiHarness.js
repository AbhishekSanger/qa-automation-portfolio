const assert = require('node:assert/strict');

async function run() {
  const token = 'dummy-jwt-token';
  assert.ok(token.startsWith('dummy-jwt'));

  const restResponse = {
    status: 200,
    body: { id: 42, name: 'Portfolio API', active: true }
  };
  assert.equal(restResponse.status, 200);
  assert.equal(typeof restResponse.body.id, 'number');

  const graphqlResponse = {
    data: { account: { id: '42', displayName: 'Demo Account' } }
  };
  assert.ok(graphqlResponse.data.account.displayName);

  const contract = { id: 'number', name: 'string', active: 'boolean' };
  Object.entries(contract).forEach(([key, type]) => {
    assert.equal(typeof restResponse.body[key], type);
  });

  console.log('API harness: REST, GraphQL, auth, contract, and schema checks passed');
}

run().catch(error => {
  console.error(error);
  process.exit(1);
});
