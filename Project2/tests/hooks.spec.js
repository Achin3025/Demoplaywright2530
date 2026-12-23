import{test, expect} from '@playwright/test';


test.beforeEach(async () =>{
console.log("This is before each hook");
});

test.afterEach(async () =>{
console.log("This is after each hook");
});



test('sample test1', async () => {
console.log('sample test 1');
});

test('sample test2', async()=>{
console.log('sample test 2');
});

test('sample test3', async()=>{
console.log('sample test 3');
});
