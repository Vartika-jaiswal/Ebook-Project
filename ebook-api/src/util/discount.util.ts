const discount = (price:number,discount:number) =>{
    const discountprice = (price * discount)/100;
    const total = price - discountprice
    return total
}

export default discount