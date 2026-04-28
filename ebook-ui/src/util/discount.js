const discount = (price,discount) =>{
    const discountprice = (price * discount)/100;
    const total = price - discountprice
    return total
}

export default discount