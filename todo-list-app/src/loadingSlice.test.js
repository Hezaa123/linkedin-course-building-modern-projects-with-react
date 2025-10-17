import { loadingSliceDef } from './loadingSlice.js';

const testLoadingSlice = () => {
    const state = {
        value: {
            completed: true
        }
    };

    loadingSliceDef.reducers.loadingStarted(state);
    
    if(state.value.completed) {
        throw new Error('Loading should not be completed');
    } else {
        console.log('The loadingStarted reducer works!');
    }
}

testLoadingSlice();