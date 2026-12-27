import Link from "next/link";
import { broadcastRole, broadcasts, comparisons, eras, liveOffer, shown } from "@/lib/content";
import { BroadcastCompare } from "./BroadcastCompare";
import { Confirm } from "./Confirm";
import { SignalPath } from "./SignalPath";

// The signature case: what Brooklyn College Athletics broadcasts looked like before and after Shazib joined,
// and which parts of the change are confirmed as his.
export function BehindTheBroadcast({ cta = true }: { cta?: boolean }) {
  return (
    <section className="pad dark btb" id="behind-the-broadcast" aria-labelledby="btb-h">
      <div className="w">
        <p className="kicker">Behind the Broadcast</p>
        <h2 id="btb-h">Brooklyn College Athletics broadcasts, 2020 to 2026</h2>
        <p className="sub">Public streams from the Bulldogs YouTube channel, compared moment by moment. Pick a comparison, then jump to the times listed underneath.</p>
        <BroadcastCompare comparisons={comparisons} broadcasts={broadcasts} />

        <div className="split btb-more">
          <div>
            <h3>What the footage shows</h3>
            <ol className="eras">{eras.map((e) => <li key={e.when}><b>{e.when}</b><span>{e.what}</span></li>)}</ol>
            <p className="fine">Not a straight line: the 2020 broadcast had on-camera commentators and name graphics that the 2021 to 2022 streams did not. Sound was not compared.</p>
          </div>
          <div>
            <h3>My part</h3>
            <ul className="dots">
              {broadcastRole.confirmed.map((r) => <li key={r}>{r}</li>)}
              {shown(broadcastRole) && broadcastRole.pending === undefined && <li>{broadcastRole.specific}</li>}
            </ul>
            <p className="fine">{broadcastRole.team}</p>
            <Confirm pending={broadcastRole.pending} />
            {cta && (
              <p className="actions">
                {shown(liveOffer) ? <Link className="btn light" href="/live-production#book">Request Live Production</Link> : <Link className="btn light" href="/#contact">Get in touch</Link>}
              </p>
            )}
          </div>
        </div>
        <h3 className="path-h">How a broadcast runs now</h3>
        <SignalPath />
      </div>
    </section>
  );
}
