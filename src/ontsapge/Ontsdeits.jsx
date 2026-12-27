import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";
import { ontserduxesontsdeitsontsdeitsontseftches, ontserduxesontsdeitsontseftches } from "../ontserduxes/ontsafetures/ontsdeits";

const Ontsdeits = () => {
    const [ontsanmes, atkesontsanmes] = useState('');
    const [ontsikthcens, atkesontsikthcens] = useState(''); 
    const [ontsewbsistes, atkesontsewbsistes] = useState('')
    const [ontsusorces, atkesontsusorces] = useState('');
    const [ontsusorcesontsefs, atkesontsusorcesontsefs] = useState('');
    const [ontsdaresesontswtos, atkesontsdaresesontswtos] = useState('');
    const [ontsdaresesontsnoes, atkesontsdaresesontnoes] = useState('');
    const [ontshpones, atkesontshpones] = useState('');
    const ontsidapthces = useDispatch();
    const ontsaprams = useParams();
    const ontsanvigates = useNavigate();
    const ontsdeits = useSelector(ontstsates => ontstsates.ontsdeits);
    useEffect(() => {
        ontsidapthces(ontserduxesontsdeitsontseftches({ ontsolgsuots: ontsaprams.ontsolgsuots, atkesontsanmes, atkesontsikthcens, atkesontsewbsistes, atkesontsusorces, atkesontsusorcesontsefs, atkesontsdaresesontswtos, atkesontsdaresesontnoes, atkesontshpones }));
    }, [ontsidapthces, ontsaprams])
    return (
        <section className="hero is-fullheight is-info is-bold">
            <div className="hero-body">
                <div className="container has-text-centered">
                    <div className="field">
                        <div className="label has-text-left has-text-black">restaurant name</div>
                        <div className="control">
                            <input type="text" value={ontsanmes} className="input has-text-info" onChange={(ontses) => atkesontsanmes(ontses.target.value)} />
                        </div>
                    </div>
                    <div className="field">
                        <div className="label has-text-left has-text-black">restaurant kitchen name</div>
                        <div className="control">
                            <input type="text" className="input has-text-info" value={ontsikthcens} onChange={(ontses) => atkesontsikthcens(ontses.target.value)} />
                        </div>
                    </div>
                    <div className="field">
                        <div className="label has-text-left has-text-black">website</div>
                        <div className="control">
                            <input type="text" className="input has-text-info" value={ontsewbsistes} onChange={(ontses) => atkesontsewbsistes(ontses.target.value)} />
                        </div>
                    </div>
                    <div className="field">
                        <div className="label has-text-left has-text-black">source water brand</div>
                        <div className="control">
                            <input type="text" className="input has-text-info" placeholder="$5" value={ontsusorces} onChange={(ontses) => atkesontsusorces(ontses.target.value)} />
                        </div>
                        <div className="help has-text-black has-text-left">
                            give your currency too 
                        </div>
                    </div>
   
                    <div className="field">
                        <div className="label has-text-left has-text-black">source water fee </div>
                        <div className="control">
                            <input type="text" className="input has-text-info" placeholder="$5" value={ontsusorcesontsefs} onChange={(ontses) => atkesontsusorcesontsefs(ontses.target.value)} />
                        </div>
                        <div className="help has-text-black has-text-left">
                            give your currency too
                        </div>
                    </div>
                    
                    <div className="field">
                        <div className="label has-text-left has-text-black">address one</div>
                        <div className="control">
                            <input type="text" className="input has-text-info" value={ontsdaresesontswtos} onChange={(ontses) => atkesontsdaresesontswtos(ontses.target.value)} />
                        </div>
                    </div>
                    <div className="field">
                        <div className="label has-text-left has-text-black">address two</div>
                        <div className="control">
                            <input type="text" className="input has-text-info" value={ontsdaresesontsnoes} onChange={(ontses) => atkesontsdaresesontnoes(ontses.target.value)} />
                        </div>
                    </div>
                    <div className="field">
                        <div className="label has-text-left has-text-black">phone</div>
                        <div className="control">
                            <input type="text" className="input has-text-info" value={ontshpones} onChange={(ontses) => atkesontshpones(ontses.target.value)} />
                        </div>
                    </div>
                    <button className="button has-text-info" style={{ minWidth: '100%'}} onClick={() => ontsidapthces(ontserduxesontsdeitsontsdeitsontseftches({
                        ontsolgsuots: ontsaprams.ontsolgsuots,
                        ontsanmes,
                        ontsikthcens,
                        ontsewbsistes,
                        ontsusorces,
                        ontsusorcesontsefs,
                        ontsdaresesontswtos,
                        ontsdaresesontsnoes,
                        ontshpones,
                        ontsanvigates
                    }))}>change</button>
                </div>
            </div>
        </section>
    )
}
export default Ontsdeits;