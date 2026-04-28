const camelCase = (name: string) =>{
    const featureSplit = name.split("-")
    console.log(featureSplit);
    const featureArray = featureSplit.map((item)=>{
        const firstLetter = item[0].toUpperCase();
        const restLetter = item.slice(1);
        console.log(firstLetter,restLetter);
        return firstLetter+restLetter
    }
    );
    const feature = featureArray.join("");
    console.log(feature);
    return feature;
}

export default camelCase;