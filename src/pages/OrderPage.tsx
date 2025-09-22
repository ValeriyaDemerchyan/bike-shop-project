import { Formik, Form, Field } from "formik"
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { clearCart } from "../store/cartSlice";


function validateEmail (value: string) {
    if(!value) {
        return 'Required';
    } else if (!/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,4}$/i.test(value)) {
        return 'Invalid email address';
    }
}

function validatePhone (value: string) {
    if (!value) {
        return 'Required';
    } else if (!/^\+?\d+$/.test(value)) {
        return 'Invalid phone number';
    }
}

function validateUserData(value: string) {
    if (!value) {
        return 'Required';
    } else if (!/^[А-Яа-яЁёA-Za-z\s]+$/.test(value)) {  
        return 'Invalid user data';
    }
}


export function OrderPage () {
    const navigate = useNavigate();
    const dispatch = useDispatch();
    return(
        <>
        <Formik
      initialValues={{
        userData: '',
        phone: '',
        email: '',
      }}
      onSubmit = {() => {
        alert('Ваш заказ успешно оформлен');
        dispatch(clearCart())
        navigate('/')
      }}
      >
        {({ errors, touched}) => (
            <Form>
            <label htmlFor="userData">ФИО</label>
            <Field id="userData" name="userData" placeholder="Иванов Иван" validate={validateUserData} className ={errors.userData && touched.userData ? 'input-error' : ''}/>
            {errors.userData && touched.userData ? (
                <div className="error">{errors.userData}</div>
            ) : null}
            <label htmlFor="phone">Номер телефона</label>
            <Field className ={errors.phone && touched.phone ? 'input-error' : ''} id="phone" name="phone" placeholder="+7-(945)-300-30-30" validate={validatePhone} />
            {errors.phone && touched.phone ? (
                <span className="error">{errors.phone}</span>
            ) : null}
    
            <label htmlFor="email">Email</label>
            <Field
              id="email"
              name="email"
              placeholder="jane@acme.com"
              type="email"
              validate={validateEmail}
              className ={errors.email && touched.email ? 'input-error' : ''}
            />
             {errors.email && touched.email ? (
                <div className="error">{errors.email}</div>
            ) : null}
            <button type="submit">Submit</button>
          </Form>          
        )}     
    </Formik>
       </>
    )
}