import * as YUP from 'yup';

let ProductAddSchema = YUP.object({
  name: YUP.string().required("Name is required"),
  category: YUP.string().required("Category is required"),
  inStock: YUP.boolean().required("InStock is required"),
  price: YUP.string().test("checkPosi", "price must be greater than zero", (field)=>{
    if(field >= 0){
      return true;
    }else{
      return false;
    }
  }).required("Price is required"),
})

export default ProductAddSchema