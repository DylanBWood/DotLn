# WO-300 scenario evidence

The working tree used for the detailed fixture run was `3c2749f858b281686419b68555590652295a0104`. Its product code identity was `899aa01d9858a9a87ed23a7bb9b0adce82cb4fd668cfcde05eed1d1223997bd6`. The Tree column identifies that working tree. Values in W05, W08 and W08a and the re-cut rows can also identify an input created inside the test.

The parent `npm test -- --only plan-refutation` ran the registered review fixture. Its successful task summary suppresses individual assertions. A run of the same fixture at the same product identity supplied the selected and control outputs below. Both arms of each assertion ran. The W55–W57 control records the observed exit status on the judged base using the retained input bytes.

| Case | Executed fixture | Selected observation | Control output | Tree |
| --- | --- | --- | --- | --- |
| W01 | uses the assigned claude return channel | `["F1"]` | `[]` | `3c2749f858b2` |
| W02 | uses the assigned codex return channel | `["F1"]` | `[]` | `3c2749f858b2` |
| W03 | uses the assigned codex return channel | `"final output absent"` | `[]` | `3c2749f858b2` |
| W04 | the result belongs to its allocation | `"WO-901/round-1-criteria/1-c1c524e615229acba892d645a7ebce99c9ae338c30701bd1788c4341a4ef602d"` | `"return channel differs"` | `3c2749f858b2` |
| W05 | filing after a checkout move preserves the reviewed tree | `"e8346905c630dae6d0ddcd2113016178364bbc72"` | `"9b10f16f7606f8cb514bb77064e923998ef68cab"` | `3c2749f858b2` |
| W06 | an echoed ID from another allocation supplies no channel | `"return channel differs"` | `"accepted"` | `3c2749f858b2` |
| W07 | preparation charges no worker | `0` | `1` | `3c2749f858b2` |
| W08 | first read after the source checkout moves | `"incomplete"` | `{"filedTree":"e8346905c630dae6d0ddcd2113016178364bbc72","workerRead":"export const value = 3;"}` | `3c2749f858b2` |
| W08a | first read after the source checkout moves | `"e8346905c630dae6d0ddcd2113016178364bbc72"` | `"incomplete"` | `3c2749f858b2` |
| W08b | preview writes no request | `0` | `1` | `3c2749f858b2` |
| W09 | trailing JSON whitespace | `"F1"` | `"rejected whitespace"` | `3c2749f858b2` |
| W10 | leading sentence | `"one whole JSON result required"` | `"F1"` | `3c2749f858b2` |
| W11 | two whole values | `"one whole JSON result required"` | `"F1"` | `3c2749f858b2` |
| W12 | a damaged return followed by an empty example | `0` | `1` | `3c2749f858b2` |
| W13 | a JSON example inside narrative | `["F1"]` | `[]` | `3c2749f858b2` |
| W14 | an unknown controls field | `"invalid-result: change review: unknown field controls"` | `"accepted extra field"` | `3c2749f858b2` |
| W15 | refuses the damaged re-cut answer | `"invalid-result: change review: missing field recut"` | `"accepted by the partial check"` | `3c2749f858b2` |
| W16 | a launched planning review keeps the typed reviewed disposition | `"reviewed"` | `"refused"` | `3c2749f858b2` |
| W17 | an item retains its typed disposition and note | `"see section 4"` | `null` | `3c2749f858b2` |
| W18 | an item retains its typed disposition and note | `"missing"` | `"acted on"` | `3c2749f858b2` |
| W19 | an item retains its typed disposition and note | `"deferred"` | `"acted on"` | `3c2749f858b2` |
| W20 | item coverage uses capture-scoped identities | `"invalid-result: items: missing I4a7dd5dac880db97e2ca8c38"` | `"covered"` | `3c2749f858b2` |
| W21 | item coverage uses capture-scoped identities | `"invalid-result: items: duplicate If1d6764b45a616a2939e306e"` | `"covered"` | `3c2749f858b2` |
| W22 | traced consumers are typed | `"invalid-result: traced consumers: missing fixture-manifests"` | `"covered by prose"` | `3c2749f858b2` |
| W23 | traced consumers are typed | `"one generated page"` | `"conflicting prose"` | `3c2749f858b2` |
| W24 | split round combines exactly the admitted batches | `["b1.F1","b2.F1"]` | `["F1"]` | `3c2749f858b2` |
| W25 | split round combines exactly the admitted batches | `"incomplete"` | `["criteria.1.F1"]` | `3c2749f858b2` |
| W26 | a split recheck answers each assigned prior | `"not-held"` | `"held"` | `3c2749f858b2` |
| W26a | a split recheck answers each assigned prior | `"invalid-result: rechecks: missing criteria.1.b1.F1"` | `"accepted present rows"` | `3c2749f858b2` |
| W27 | a v1 finding reaches the next brief with its original qualified ID | `["criteria.1.F1"]` | `[]` | `3c2749f858b2` |
| W28 | a damaged current version | `0` | `1` | `3c2749f858b2` |
| W29 | split round combines exactly the admitted batches | `["I4a7dd5dac880db97e2ca8c38","If1d6764b45a616a2939e306e"]` | `["999"]` | `3c2749f858b2` |
| W30 | ordinary result uses the ordinary schema | `["filesRead","findings","items","rechecks","report","requestId","schemaVersion","tracedConsumers"]` | `["filesRead","findings","items","rechecks","recut","report","requestId","schemaVersion","tracedConsumers"]` | `3c2749f858b2` |
| W31 | preserves the assigned re-cut answer | `["J2"]` | `["J1","J2"]` | `3c2749f858b2` |
| W32 | preserves the assigned re-cut answer | `["J1","J2"]` | `["J2"]` | `3c2749f858b2` |
| W33 | preserves the assigned re-cut answer | `null` | `"1"` | `3c2749f858b2` |
| W34 | preserves the assigned re-cut answer | `"Restore the recorded request identity."` | `null` | `3c2749f858b2` |
| W35 | preserves the assigned re-cut answer | `"2d7a538cbaa21bdd223dee186ef4827b339948dde5147c526ad73c0e68f555fb"` | `"5ba5fdd409c9305e0321fde0e5d5647909809b1637dafbcf86aa515a23eece56"` | `3c2749f858b2` |
| W36 | refuses the damaged re-cut answer | `"invalid-result: recut: missing C2"` | `"accepted by the partial check"` | `3c2749f858b2` |
| W37 | refuses the damaged re-cut answer | `"invalid-result: recut: extra C9"` | `"accepted by the partial check"` | `3c2749f858b2` |
| W38 | refuses the damaged re-cut answer | `"invalid-result: recut: duplicate C2"` | `"accepted by the partial check"` | `3c2749f858b2` |
| W39 | refuses the damaged re-cut answer | `"invalid-result: re-cut report J2 mismatch"` | `"accepted by the partial check"` | `3c2749f858b2` |
| W40 | refuses the damaged re-cut answer | `"invalid-result: re-cut owner passage names a different order revision"` | `"accepted by the partial check"` | `3c2749f858b2` |
| W41 | preserves the assigned re-cut answer | `"8dbd884d5dda5c8d6b12468101c048700ff29d2d62ba390ef622ec5390a4c79a"` | `"0ed763af1b408df137c08d1fc4454e06340089401d0c78df7a34cea0fe520610"` | `3c2749f858b2` |
| W42 | refuses the damaged re-cut answer | `"invalid-result: re-cut proposal digest mismatch"` | `"accepted by the partial check"` | `3c2749f858b2` |
| W42a | refuses the damaged re-cut answer | `"invalid-result: re-cut prior-round identity mismatch"` | `"accepted by the partial check"` | `3c2749f858b2` |
| W43 | refuses the damaged re-cut answer | `"invalid-result: re-cut role mismatch"` | `"accepted by the partial check"` | `3c2749f858b2` |
| W44 | a byte-identical retry retrieves one accepted result | `1` | `2` | `3c2749f858b2` |
| W45 | different bytes conflict with the first acceptance | `"conflicting result for request"` | `"already occupied"` | `3c2749f858b2` |
| W46 | two submissions compete under the existing store lock | `"8f9540ca250c223d4740f098cba30ff3671ba17901e4dd454e164f498051d323"` | `{"before":"d206d9e609303e440d2f1d7305068af9a40c448d01aef5f981a161826eebde75","after":"93c6d526c7d081e89991f55cc4c3572c4dc0988e1be8071847d7c771c2af34d3"}` | `3c2749f858b2` |
| W47 | an interrupted Markdown projection is recoverable | `"F1"` | `null` | `3c2749f858b2` |
| W48 | a launcher retry renders the accepted result without another worker | `0` | `1` | `3c2749f858b2` |
| W49 | screen every retained string in each result variant | `{"fields":91,"occurrences":0}` | `{"fields":91,"exposedFields":91}` | `3c2749f858b2` |
| W50 | a protected exact replacement stays incomplete | `"incomplete"` | `"2d7a538cbaa21bdd223dee186ef4827b339948dde5147c526ad73c0e68f555fb"` | `3c2749f858b2` |
| W51 | an incomplete input at refuse | `true` | `false` | `3c2749f858b2` |
| W52 | an incomplete input at advise | `true` | `false` | `3c2749f858b2` |
| W53 | an incomplete input at off | `0` | `1` | `3c2749f858b2` |
| W54 | a damaged stored result is unavailable | `"unavailable"` | `"Changed bytes after acceptance."` | `3c2749f858b2` |
| W55 | the original public spelling names its replacement | `2` | `0` | `3c2749f858b2` |
| W56 | the original public spelling names its replacement | `2` | `0` | `3c2749f858b2` |
| W57 | the original public spelling names its replacement | `2` | `0` | `3c2749f858b2` |
