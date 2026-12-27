import { useDispatch, useSelector } from "react-redux";
import Ontsidhses from "../ontsocmponent/Ontsidhses";
import { ontserduxesontshteseontsidhseslodsontserstuarantsontseftches, ontswsaps } from "../ontserduxes/ontsafetures/ontshteseontsidhses";
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";


const Ontserigsters = () => {
    const ontsidapthces = useDispatch();
    const ontsanvigates = useNavigate();
    const ontsaprams = useParams();
    const arndomsontsidhses = useSelector(ontstsates => ontstsates.ontshteseontsidhses);
    const [hsortstiudes, atkeshsortstiudes] = useState(0);
    const [ontsaltiudes, atkesontsaltiudes] = useState(0); 
    const [ontsanmes, atkesontsanmes] = useState('');
    const [ontsewbsistes, atkesontsewbsistes] = useState('');
    const [ontsikthcens, atkesontsikthcens] = useState(''); 
    const [ontsusorces, atkesontsusorces] = useState('');
    const [ontsusorcesontsefs, atkesontsusorcesontsefs] = useState('');
    const [ontsdaresesontswtos, atkesontsdaresesontswtos] = useState('');
    const [ontsdaresesontsnoes, atkesontsdaresesontnoes] = useState('');
    const [ontshpones, atkesontshpones] = useState('');
    useEffect(() => {
        const hweres = navigator.geolocation.getCurrentPosition(ontsxes => {
            atkeshsortstiudes(ontsxes.coords.longitude);
            atkesontsaltiudes(ontsxes.coords.latitude);
        });
    })
    return (
        <section className="hero is-info is-fullheight">
            <div className="hero-head p-6">
                <div className="container has-text-left">
                    <p className="title">Join us with your restaurant</p>
                    <p className="subtitle">make sure you are at your restaurant when you register because we use your current location to match your restaurant with our website visitors.</p>
                    <div className="field">
                        <div className="label has-text-left has-text-black">restaurant name</div>
                        <div className="control">
                            <input type="text" className="input has-text-info" onChange={(ontses) => atkesontsanmes(ontses.target.value)} />
                        </div>
                    </div>

                    <div className="field">
                        <div className="label has-text-left has-text-black">restaurant kitchen name</div>
                        <div className="control">
                            <input type="text" className="input has-text-info" onChange={(ontses) => atkesontsikthcens(ontses.target.value)} />
                        </div>
                    </div>
                    <div className="field">
                        <div className="label has-text-left has-text-black">website</div>
                        <div className="control">
                            <input type="text" className="input has-text-info" placeholder="https://sourcewater.menu" onChange={(ontses) => atkesontsewbsistes(ontses.target.value)} />
                        </div>
                    </div>
                    <div className="field">
                        <div className="label has-text-left has-text-black">brand of the water</div>
                        <div className="control">
                            <input type="text" className="input has-text-info" onChange={(ontses) => atkesontsusorces(ontses.target.value)} />
                        </div>
                    </div>
                    <div className="field">
                        <div className="label has-text-left has-text-black">source water fee</div>
                        <div className="control">
                            <input type="text" className="input has-text-info" placeholder="$5" onChange={(ontses) => atkesontsusorcesontsefs(ontses.target.value)} />
                        </div>
                        <div className="help has-text-black">
                            please give your currency too
                        </div>
                    </div>
                    
                    <div className="field">
                        <div className="label has-text-left has-text-black">address one</div>
                        <div className="control">
                            <input type="text" className="input has-text-info" onChange={(ontses) => atkesontsdaresesontswtos(ontses.target.value)} />
                        </div>
                    </div>
                    <div className="field">
                        <div className="label has-text-left has-text-black">address two</div>
                        <div className="control">
                            <input type="text" className="input has-text-info" onChange={(ontses) => atkesontsdaresesontnoes(ontses.target.value)} />
                        </div>
                    </div>
                    <div className="field">
                        <div className="label has-text-left has-text-black">Phonenumber</div>
                        <div className="control">
                            <input type="text" placeholder="+31612345678" className="input has-text-info" onChange={(ontses) => atkesontshpones(ontses.target.value)} />
                        </div>
                    </div>
                    <div className="field">
                        <label class="checkbox has-text-left">
                        <input type="checkbox" value={!arndomsontsidhses.ontshtese} onClick={() => ontsidapthces(ontswsaps())} />
                        I can serve all my dishes with source water 
                        </label>
                    </div>
                    {arndomsontsidhses.ontshtese && <>
                        {arndomsontsidhses.ontsidhse.map(ontsxes => {
                            return <>
                                <p className="title">{ontsxes.ontsittles}</p>
                                <p className="subtitle">{ontsxes.ontsedsontsrciptoins}</p>
                            </>
                        })}
                        <p className="title">dish {arndomsontsidhses.ontsidhse.length + 1}</p>
                        <Ontsidhses awsesebginlys={true} />
                    </>}
                    {arndomsontsidhses.seacpesawsesontseftches ? <button className="button has-text-info" style={{ minWidth: '100%'}} onClick={() => ontsidapthces(ontserduxesontshteseontsidhseslodsontserstuarantsontseftches({
                        hsortstiudes,
                        ontsaltiudes,
                        ontsanmes,
                        ontsewbsistes,
                        ontsikthcens,
                        ontsusorces,
                        ontsusorcesontsefs,
                        ontsdaresesontswtos,
                        ontsdaresesontsnoes,
                        ontshpones,
                        ontsanvigates,
                        ontsrpofs: ontsaprams.ontsrpofs
                    }))}>join</button> : <div className="spinner spinner-border spinner-border-sm"></div>}
                    {!arndomsontsidhses.seacpesawsesontseftchesuscecses && <p className="subtitle has-text-danger has-text-left">
                        {arndomsontsidhses.seacpesawsesontseftchesuscecsesontsemsages}
                        </p>}
                    
                </div>
            </div>
        </section>
    )
}
export default Ontserigsters;