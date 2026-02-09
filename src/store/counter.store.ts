import { makeAutoObservable } from "mobx";

class CounterStore {
    // use private to avoid conflict with getter/setter
    private _count = 0;
    savedCount: null | number = null;

    get count() {
        return this._count;
    }
    get total() {
        return this.count * 3;
    }
    // allow to control changes
    set count(value: number) {
        if (value < 0) {
            this._count = 0;
        } else if (value > 20) {
            this._count = 20;
        } else {
            this._count = value;
        }
    }

    constructor() {
        // makeObservable(this, {
        //     count: observable,
        //     increment: action,
        //     decrement: action,
        //     total: computed,
        // })
        // automatically watch after changes to avoid writing manually when adding
        makeAutoObservable(this);
    }
    increment = (value: number) => {
        this.count += value;
    };

    decrement = (value: number) => {
        this.count -= value;
    };

    saveCount = () => {
        this.savedCount = this._count;
    };

    removeSavedCount = () => {
        this.savedCount = null;
    };
}

// export store instance
export default new CounterStore();