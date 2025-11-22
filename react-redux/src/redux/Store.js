import {createStore} from 'redux';

const initialSate = {
    value: 0
};

function appReducer(prevState = initialSate,action){
    switch(action.type){
        case 'increment':
            return{
                ...prevState,
                value:prevState.value + 1
            };
        case 'decrement' :
            return{
                ...prevState,
                value:prevState.value - 1
            };
        default:
            return prevState;   
    }
}

const Store = createStore(appReducer);

export default Store;

