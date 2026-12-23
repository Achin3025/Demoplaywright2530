import{test, expect} from '@playwright/test';


test.beforeAll(async() =>{
console.log('set up-before running all tests')
});

test.afterAll(async() =>{
console.log('tear down-after running all tests');
});

test.beforeEach(async() =>{
console.log('set up-before each test');
});

test.afterEach(async() =>{
console.log('tear down-after each test');
});

test('sample test 1', async () => {
console.log('sample test 1');
});

test('sample test 2', async()=>{
console.log('sample test 2');
});

