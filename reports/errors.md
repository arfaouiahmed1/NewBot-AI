# Most confident mistakes

210 of 968 test sentences are wrong. These are the 8 the model was surest about.
Word weights come from LIME: positive pushes towards the predicted label, negative away.
Sentences are from Financial PhraseBank (Malo et al., 2014), CC BY-NC-SA 3.0.

> Previously , EB delivered a custom solution for LG Electronics and now is making it commercially available for other mobile terminal vendors as well as to wireless operators .

Labelled **positive**, predicted **neutral** (0.95). Words: is (+0.06), now (-0.04), as (+0.04), other (+0.04), well (+0.03), delivered (+0.03).

> Glaston , headquartered in Tampere , Finland , is a growing , international glass technology company .

Labelled **positive**, predicted **neutral** (0.94). Words: headquartered (+0.11), is (+0.10), technology (-0.09), Finland (+0.06), Glaston (+0.05), Tampere (+0.03).

> As a result , the number of personnel in Finland will be reduced by 158 .

Labelled **neutral**, predicted **negative** (0.94). Words: result (+0.47), personnel (+0.16), will (-0.12), in (+0.11), by (+0.10), be (-0.07).

> We are also pleased to welcome the new employees to Tieto . '

Labelled **neutral**, predicted **positive** (0.94). Words: We (+0.25), to (+0.23), pleased (+0.16), employees (-0.07), welcome (+0.06), new (+0.05).

> Border Guard Service has banned the mooring of the company car-shipping ferry on its test travel at the railroad-car terminal of the Russian port as the border checkpoint is not yet ready .

Labelled **negative**, predicted **neutral** (0.93). Words: not (+0.07), is (+0.07), has (-0.04), the (+0.04), of (+0.03), car (-0.03).

> It is a disappointment to see the plan folded .

Labelled **negative**, predicted **neutral** (0.93). Words: is (+0.16), see (+0.05), to (-0.05), the (+0.02), plan (+0.02), disappointment (-0.01).

> Mformation and Nokia noted they have established interoperability agreements that cover commercially proven , standards-based management of mobile devices , as well as mobile device security and mobile application management .

Labelled **positive**, predicted **neutral** (0.92). Words: as (+0.06), well (+0.04), agreements (+0.03), that (-0.03), device (+0.03), have (-0.02).

> The prosecutor is also demanding Outokumpu pay a fine of EUR 800,000 at most .

Labelled **negative**, predicted **neutral** (0.92). Words: is (+0.10), 000 (+0.04), EUR (-0.04), most (-0.03), fine (+0.02), demanding (-0.02).
