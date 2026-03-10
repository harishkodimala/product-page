function Product(props)
{
    let {productId, name,
                price,
                brand,
                description,
                image }=props.product
    return(
        <div className=" p-10 border-2 rounded-3xl w-80 h-100 m-5 bg-amber-50 text-black  ">
            <img className=" w-90 h-30 mb-5"
            src={image} alt="" />
            <p className="text-2xl text-center m-3">{name}</p>
            <p>{price}</p>
            <p>{brand}</p>
            <p>{description}</p>
            

        </div>
    )
}


export default Product;