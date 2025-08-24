import React, { useState, useEffect } from 'react'
import { API_URL } from '../api'
import { useParams } from 'react-router-dom'
import TopBar from "./TopBar";


const ProductMenu = () => {
    const [products, setProducts] = useState([])
    const { firmId, firmName } = useParams()

    const prosuctHandler = async () => {
        try {
            const response = await fetch(`${API_URL}/product/${firmId}/products`)
            const newProductData = await response.json()
            setProducts(newProductData.products);
            console.log(newProductData);

        } catch (error) {
            console.error("Products failed to fatch")
        }
    }
    useEffect(() => {
        prosuctHandler()
    }, [])


    return (
        <>
            <TopBar />
            <h1 className='restaurantname'> {firmName}  Restaurant</h1>
            <section className="productSection">
                {products.map((item, idx) => (
                    <div key={idx} className="productCard">
                        <div className="productInfo">
                            <div className="productName">{item.productName}</div>
                            <div className="productDetails">
                                <p>₹{item.price}</p>
                                <p>{item.description}</p>
                            </div>
                        </div>

                        <div className="productImages">
                            <img src={`${API_URL}/uploads/${item.image}`} alt={item.productName} />
                            <div className="productActions">
                                <button className="addButton">
                                    <span className="plusIcon">+</span> ADD
                                </button>
                                {item.customisable && (
                                    <div className="customisableTag">Customisable</div>
                                )}
                            </div>
                        </div>
                    </div>
                ))}
            </section>
        </>
    )
}

export default ProductMenu
