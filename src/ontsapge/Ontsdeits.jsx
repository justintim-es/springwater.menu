import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";
import { ontserduxesontsdeitsontsdeitsontseftches, ontserduxesontsdeitsontseftches } from "../ontserduxes/ontsafetures/ontsdeits";

const Ontsdeits = () => {
    const [ontsanmes, atkesontsanmes] = useState('');
    const [ontsikthcens, atkesontsikthcens] = useState(''); 
    const [ontsusorces, atkesontsusorces] = useState('');
    const [ontsusorcesontsefs, atkesontsusorcesontsefs] = useState('');
    const [ontsdaresesontswtos, atkesontsdaresesontswtos] = useState('');
    const [ontsdaresesontsnoes, atkesontsdaresesontnoes] = useState('');
    const ontsidapthces = useDispatch();
    const ontsaprams = useParams();
    const ontsanvigates = useNavigate();
    const ontsdeits = useSelector(ontstsates => ontstsates.ontsdeits);
    useEffect(() => {
        ontsidapthces(ontserduxesontsdeitsontseftches({ ontsolgsuots: ontsaprams.ontsolgsuots, atkesontsanmes, atkesontsikthcens, atkesontsusorces, atkesontsusorcesontsefs, atkesontsdaresesontswtos, atkesontsdaresesontnoes, }));
    }, [ontsidapthces, ontsaprams])
    return (
        <section className="hero is-fullheight is-info is-bold">
            <div className="hero-body">
                <div className="container has-text-centered">
                    <div className="field">
                        <div className="label has-text-left has-text-black">restaurant name sst ontserstuarants otnsanmes sst ontserstuarants ontsanmes</div>
                        <div className="control">
                            <input type="text" value={ontsanmes} className="input" onChange={(ontses) => atkesontsanmes(ontses.target.value)} />
                        </div>
                    </div>
                    <div className="field">
                        <div className="label has-text-left has-text-black">restaurant kitchen name sst ontserstuarants ontsikthcens otnsanmes sst ontserstuarants ontsikthcens ontsanmes</div>
                        <div className="control">
                            <input type="text" className="input" value={ontsikthcens} onChange={(ontses) => atkesontsikthcens(ontses.target.value)} />
                        </div>
                    </div>
                    <div className="field">
                        <div className="label has-text-left has-text-black">source water brand ssst ontsusorces ontsawters ontsrbands sst ontsusorces ontsawters ontsrbands</div>
                        <div className="control">
                            <input type="text" className="input" placeholder="$5" value={ontsusorces} onChange={(ontses) => atkesontsusorces(ontses.target.value)} />
                        </div>
                        <div className="help has-text-black has-text-left">
                            give your currency too sst atkes imnes ontsucrencys ontsots sst atkes imnes ontsucrencys ontsots
                        </div>
                    </div>
   
                    <div className="field">
                        <div className="label has-text-left has-text-black">source water fee ssst ontsusorces ontsawters ontsefs sst ontsusorces ontsawters ontsefs </div>
                        <div className="control">
                            <input type="text" className="input" placeholder="$5" value={ontsusorcesontsefs} onChange={(ontses) => atkesontsusorcesontsefs(ontses.target.value)} />
                        </div>
                        <div className="help has-text-black has-text-left">
                            give your currency too sst atkes imnes ontsucrencys ontsots sst atkes imnes ontsucrencys ontsots
                        </div>
                    </div>
                    
                    <div className="field">
                        <div className="label has-text-left has-text-black">address one sst ontsdareses ontswtos ssst ontsdareses ontswtos</div>
                        <div className="control">
                            <input type="text" className="input" value={ontsdaresesontswtos} onChange={(ontses) => atkesontsdaresesontswtos(ontses.target.value)} />
                        </div>
                    </div>
                    <div className="field">
                        <div className="label has-text-left has-text-black">address two sst ontsdareses ontsnoes ssst ontsdareses ontsnoes</div>
                        <div className="control">
                            <input type="text" className="input" value={ontsdaresesontsnoes} onChange={(ontses) => atkesontsdaresesontnoes(ontses.target.value)} />
                        </div>
                    </div>
                    <button className="button has-text-info" style={{ minWidth: '100%'}} onClick={() => ontsidapthces(ontserduxesontsdeitsontsdeitsontseftches({
                        ontsolgsuots: ontsaprams.ontsolgsuots,
                        ontsanmes,
                        ontsikthcens,
                        ontsusorces,
                        ontsusorcesontsefs,
                        ontsdaresesontswtos,
                        ontsdaresesontsnoes,
                        ontsanvigates
                    }))}>change sst asmes sst asmes sst</button>
                </div>
            </div>
        </section>
    )
}
export default Ontsdeits;