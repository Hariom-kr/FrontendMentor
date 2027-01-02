import img from "./assets/image-product-desktop.jpg"
import cart from "./assets/icon-cart.svg"

function Product() {
  return (
   <div className="bg-[hsl(30,38%,92%)] min-h-screen flex justify-center items-center">

  <div className="bg-white w-full max-w-[600px] flex rounded-xl overflow-hidden">

    <div className="w-1/2">
      <img src={img} alt="Perfume" className="w-full h-full object-cover" />
    </div>

    <div className="w-1/2 p-8 flex flex-col gap-6">

      <p className="font-[Montserrat] font-medium text-[hsl(228,12%,48%)] text-xs tracking-[5px]">
        PERFUME
      </p>

      <h1 className="font-[Fraunces] font-bold text-[32px] leading-none text-[hsl(212,21%,14%)]">
        Gabrielle Essence Eau De Parfum
      </h1>

      <p className="font-[Montserrat] font-medium text-[14px] leading-6 text-[hsl(228,12%,48%)]">
        A floral, solar and voluptuous interpretation
        composed by Olivier Polge, Perfumer-Creator
        for the House of CHANEL.
      </p>

      <div className="flex items-center gap-5">

        <p className="font-[Fraunces] font-bold text-[32px] text-[hsl(158,36%,37%)]">
          $149.99
        </p>

        <p className="font-[Montserrat] font-medium text-[13px] text-[hsl(228,12%,48%)] line-through">
          $169.99
        </p>

      </div>

      <div>
        <button className="bg-[hsl(158,36%,37%)] text-white flex item-center justify-center gap-2
        w-full py-3 rounded-lg font-[Montserrat] font-bold text-[14px] cursor-pointer hover:bg-[hsl(158,42%,18%)]">
          <img src={cart} alt="" />
          Add to cart
        </button>
      </div>


    </div>
  </div>
</div>
  )
}

export default Product
