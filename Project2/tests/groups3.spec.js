import{test, expect} from '@playwright/test';


test.beforeAll(async() =>{
console.log('set up-before running all tests')
});

test.afterAll(async() =>{
console.log('tear down-after running all tests');
});


test.beforeEach(async () => {
    console.log('set up before each test');
});

test.afterEach(async() =>{
console.log('tear down-after each test');
});


test.describe('login1', ()=>{

test('sample test1', async () => {
console.log('sample test 1');
});

test('sample test2', async()=>{
console.log('sample test 2');
});

});

// test.describe('registration1', ()=>{

// test('sample test3', async()=>{
// console.log('sample test 3');
// });

// test('sample test 4', async()=>{
// console.log('sample test 4');
// });
//});