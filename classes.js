class HashMap{
    constructor(loadFactor = 0.75, capacity = 16){
        this.loadFactor = loadFactor
        this.capacity = capacity
        this.buckets = new Array(capacity)
    }
    hash(key){
        let hashCode = 0;
      
        const primeNumber = 31;
        for (let i = 0; i < key.length; i++) {
            hashCode = primeNumber * hashCode + key.charCodeAt(i);
            //Use modulo to avoid very long integers being generated
            hashCode = hashCode % this.capacity;
        }

        return hashCode;
    }
    checkIndex(index){
        if (index < 0 || index >= this.buckets.length) {
            throw new Error("Trying to access index out of bounds");
        }
    }
    set(key, value){
        //check if loadFactor is exceeded
        const currentLoad = this.length() / this.capacity;
        if(currentLoad >= this.loadFactor)
            this.expand();

        //first, hash the key
        const hashCode = this.hash(key);

        //check if hashCode is out of bound
        this.checkIndex(hashCode);

        //store they key-value pair
        let bucketContent = this.buckets[hashCode];
        if(bucketContent === undefined){
            this.buckets[hashCode] = {[key]:value};
        }
        else
            this.buckets[hashCode][key] = value;
    }

    expand(){
        const newCapacity = this.capacity * 2;

        //create new empty hashmap with the new capacity
        let newHashMap = new HashMap(this.loadFactor,newCapacity);

        //copy current data to new hashmap
        for (const[ key , value ] of this.entries())
            newHashMap.set(key,value);
        Object.assign(this,newHashMap);
        console.log("HashMap has been expanded");

    }
    get(key){
        //first, hash the key
        const hashCode = this.hash(key);
        //check if hashCode is out of bound
        this.checkIndex(hashCode);
        const bucket = this.buckets[hashCode];
        return bucket ? bucket[key] ?? null : null;
    }

    has(key){
        //first, hash the key
        const hashCode = this.hash(key);
        //check if hashCode is out of bound
        this.checkIndex(hashCode);
        return this.buckets[hashCode][key] ? true : false;
    }

    remove(key){
        //first, hash the key
        const hashCode = this.hash(key);
        //check if hashCode is out of bound
        this.checkIndex(hashCode);
        if (!this.buckets[hashCode] || !(key in this.buckets[hashCode])) 
            return false;
        delete this.buckets[hashCode][key];
        return true;
    }

    length(){
        let count = 0;
        for (let i = 0 ; i < this.buckets.length ; i++){
            const bucket = this.buckets[i];
            if(bucket)
                count += Object.keys(bucket).length;
        }
        return count;
    }

    clear(){
        //this = new HashMap;
        Object.assign(this, new HashMap);
    }

    keys(){
        let keys = [];
        for (let i = 0 ; i < this.buckets.length ; i++){
            const bucket = this.buckets[i];
            if(bucket)
                keys = keys.concat(Object.keys(bucket));
        }
        return keys;
    }

    values(){
        let values = [];
        for (let i = 0 ; i < this.buckets.length ; i++){
            const bucket = this.buckets[i];
            if(bucket)
                values =values.concat(Object.values(bucket));
        }
        return values;
    }

    entries(){
        let entries = [];
        for (let i = 0 ; i < this.buckets.length ; i++){
            const bucket = this.buckets[i];
            if(bucket)
                entries = entries.concat(Object.entries(bucket));
        }
        return entries;
    }
    print(){
        return this.buckets;
    }
}

export default HashMap