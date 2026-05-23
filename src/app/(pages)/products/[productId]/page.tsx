import { AddToCartBtn, ProductPhotoSlider } from "@/components";
import AddToWishListBtn from "@/components/products/AddToWishListBtn";
import { Product } from "@/interfaces/Product";
import { addProductToCart, addProductToWishList } from "@/lib/productUtils";
import { cn, formatPrice } from "@/lib/utils";
import { RotateCcw, Shield, Truck } from "lucide-react";
import Link from "next/link";

type ProductDetailsProps = {
  params: Promise<{ productId: string }>;
};

export default async function ProductDetailspage(props: ProductDetailsProps) {
  //bring the product id from the url
  const productId = await props.params.then((response) => response.productId);

  // fetch data about the one product by its id to display it in the page
  async function getProductDetails(productID: string): Promise<Product> {
    const respone = await fetch("https://ecommerce.routemisr.com/api/v1/products/" + productID,
      ).then((res) => res.json());
      
    console.log(respone);
    return respone.data;
  }

  // bring data of the one product to disply it
  const productDetails = await getProductDetails(productId);
  return (
    <div className="min-h-screen w-[90%] mx-auto py-10">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
        {/* Slider component part*/}
        <div>
          <ProductPhotoSlider
            images={productDetails.images}
            title={productDetails.title}
          />
        </div>

        {/* Product info part */}
        <div className="mt-8">
          <div className="flex flex-col gap-4 ">
            <p className="text-gray-400 hover:underline">
              <Link href={`/brands/${productDetails.brand._id}`}>
                {productDetails.brand.name}
              </Link>
            </p>
            <h1 className="text-2xl md:text-3xl font-bold">
              {productDetails.title}
            </h1>

            <Link
              href={`/categories/${productDetails.category._id}`}
              className="text-gray-500 hover:underline"
            >
              {productDetails.category.name}
            </Link>

            <p className="text-lg font-semibold">
              {formatPrice(productDetails.price)}
            </p>

            <h1 className="font-semibold"> Description </h1>
            <p className="text-gray-600 ">{productDetails.description}</p>
            <div className="flex justify-center gap-2">
              <div className=" bg-black text-white w-full flex justify-center items-center rounded-md">
                <AddToCartBtn addProductToCart={addProductToCart} productId = {productDetails._id}/>
              </div>

              <div className="shadow-md rounded-md w-10 h-10 flex justify-center items-center">
                 <AddToWishListBtn addProductToWishList={addProductToWishList} productId={productDetails._id} />
              </div>
             
            </div>

            {/* Stock Status */}
            <div className="flex items-center gap-2">
              <span className="text-sm font-medium">Stock:</span>
              <span
                className={cn(
                  `text-sm ${
                    productDetails.quantity > 0
                      ? "text-green-600"
                      : "text-red-600"
                  }`,
                )}
              >
                {productDetails.quantity > 0
                  ? `${productDetails.quantity} available`
                  : "Out of stock"}
              </span>
            </div>

            {/* Action Buttons */}

            {/* Features */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-6 border-t">
              <div className="flex items-center gap-3">
                <Truck className="h-5 w-5 text-primary" />
                <div>
                  <p className="font-medium text-sm">Free Shipping</p>
                  <p className="text-xs text-muted-foreground">
                    On orders over $50
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Shield className="h-5 w-5 text-primary" />
                <div>
                  <p className="font-medium text-sm">Secure Payment</p>
                  <p className="text-xs text-muted-foreground">
                    100% secure checkout
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <RotateCcw className="h-5 w-5 text-primary" />
                <div>
                  <p className="font-medium text-sm">Easy Returns</p>
                  <p className="text-xs text-muted-foreground">
                    30-day return policy
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
