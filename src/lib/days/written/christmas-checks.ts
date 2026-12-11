import type { PlaceCheck } from "@/lib/places/verify-place";

/**
 * Each city's Christmas day's place checks from the run that wrote it, on 2026-12-11, as Geoapify
 * answered them then (`docs/grounding.md`), recorded as the starts' are (`checks.ts`): a meal by
 * its area, any other place by its name, a place confirmed by name with the provider's point, and
 * only the places the normalizer keeps. Keyed by the city, then by the id the normalizer gives
 * each place. Written from the place round's records of the `christmas` round, and of the
 * `christmas-closures` round for Kanazawa, Nafplio, Amsterdam and London, each day's generation
 * named above its checks, and carried by the city's Christmas season (`docs/decisions.md`, "A
 * city's written day has a Christmas season").
 *
 * Data © OpenStreetMap contributors, under the ODbL, provided by Geoapify (`NOTICE`).
 */
export const CHRISTMAS_PLACE_CHECKS: Readonly<
  Record<string, Readonly<Record<string, PlaceCheck>>>
> = {
  // christmas, generation 072523f2-b361-4b32-8d8a-a31d9edf92dc, 2026-12-19
  Bologna: {
    // Coffee on Piazza Maggiore
    "stop-0:p": {
      kind: "verified",
      by: "area",
      lat: 44.4939,
      lng: 11.3431,
      placesAround: 18,
      source: "geoapify",
    },
    // Basilica di San Petronio
    "stop-1:p": {
      kind: "verified",
      by: "name",
      lat: 44.4927365,
      lng: 11.3430324,
      providerId:
        "51d1ef56f1a1af264059d38558fd113f4640f00102f9015e188d1300000000c00201920318426173696c6963612064692053616e20506574726f6e696f",
      source: "geoapify",
    },
    // Tortellini along Via Pescherie Vecchie
    "stop-2:p": {
      kind: "verified",
      by: "area",
      lat: 44.4943,
      lng: 11.3452,
      placesAround: 20,
      source: "geoapify",
    },
    // Due Torri
    "stop-3:p": {
      kind: "verified",
      by: "name",
      lat: 44.4945025,
      lng: 11.3479709,
      providerId:
        "515cebe63d29b226405927a5a0db4b3f4640f00102f901bfa4db1a00000000c0020192030944756520546f727269",
      source: "geoapify",
    },
    // Via Zamboni and Piazza Verdi
    "stop-4:p": { kind: "unverified", reason: "no-match" },
    // Coffee on Via del Pratello
    "stop-5:p": {
      kind: "verified",
      by: "area",
      lat: 44.4957,
      lng: 11.3319,
      placesAround: 6,
      source: "geoapify",
    },
    // Santo Stefano
    "stop-6:p": { kind: "unverified", reason: "no-match" },
    // Aperitivo along Via Santo Stefano
    "stop-7:p": {
      kind: "verified",
      by: "area",
      lat: 44.4903,
      lng: 11.3503,
      placesAround: 3,
      source: "geoapify",
    },
    // Tagliatelle on Via Clavature
    "stop-8:p": {
      kind: "verified",
      by: "area",
      lat: 44.4941,
      lng: 11.3441,
      placesAround: 20,
      source: "geoapify",
    },
    // Drinks around Piazza Verdi
    "stop-9:p": {
      kind: "verified",
      by: "area",
      lat: 44.4965,
      lng: 11.3512,
      placesAround: 15,
      source: "geoapify",
    },
    // Coffee on Via Clavature
    "stop-0:a1": {
      kind: "verified",
      by: "area",
      lat: 44.4941,
      lng: 11.3441,
      placesAround: 17,
      source: "geoapify",
    },
    // Coffee along Via Rizzoli
    "stop-0:a2": {
      kind: "verified",
      by: "area",
      lat: 44.4935,
      lng: 11.3464,
      placesAround: 18,
      source: "geoapify",
    },
    // Cortile di Palazzo d'Accursio
    "stop-1:a1": { kind: "unverified", reason: "no-match" },
    // Piazza del Nettuno
    "stop-1:a2": {
      kind: "verified",
      by: "name",
      lat: 44.4944457,
      lng: 11.3426396,
      providerId:
        "5109a128756eaf264059ec9227ff493f4640f00101f901f545410000000000c0020492030e4e657074756e6520537175617265",
      source: "geoapify",
    },
    // Pasta along Via Drapperie
    "stop-2:a1": {
      kind: "verified",
      by: "area",
      lat: 44.4945,
      lng: 11.3455,
      placesAround: 20,
      source: "geoapify",
    },
    // Aperitivo on Piazza Santo Stefano
    "stop-2:a2": {
      kind: "verified",
      by: "area",
      lat: 44.4915,
      lng: 11.3483,
      placesAround: 8,
      source: "geoapify",
    },
    // Via Rizzoli
    "stop-3:a2": {
      kind: "verified",
      by: "name",
      lat: 44.4942316,
      lng: 11.3464269,
      providerId:
        "51cae8dbdd5eb12640592b5327fb423f4640f00102f9017b561c4e00000000c00201920315566961204672616e636573636f2052697a7a6f6c69",
      source: "geoapify",
    },
    // Via Santo Stefano
    "stop-4:a1": {
      kind: "verified",
      by: "name",
      lat: 44.4912869,
      lng: 11.3488924,
      providerId:
        "515aa54f06a2b2264059033a387de23e4640f00102f901dc7deb0100000000c002049203115669612053616e746f2053746566616e6f",
      source: "geoapify",
    },
    // Piazza Verdi
    "stop-4:a2": {
      kind: "verified",
      by: "name",
      lat: 44.4962112,
      lng: 11.3507627,
      providerId:
        "5136502a2b97b326405957f43dd9833f4640f00101f9018bdef30000000000c002049203155069617a7a61204769757365707065205665726469",
      source: "geoapify",
    },
    // Tea near Piazza San Martino
    "stop-5:a1": {
      kind: "verified",
      by: "area",
      lat: 44.4968,
      lng: 11.3416,
      placesAround: 14,
      source: "geoapify",
    },
    // Chiesa di San Giacomo Maggiore
    "stop-6:a1": {
      kind: "verified",
      by: "name",
      lat: 44.4955611,
      lng: 11.3492881,
      providerId:
        "5193c3cce3d5b2264059bcd5ce8b6e3f4640f00102f901fd67102100000000c0020192031e4368696573612064692053616e20476961636f6d6f204d616767696f7265",
      source: "geoapify",
    },
    // Piazza Santo Stefano
    "stop-6:a2": {
      kind: "verified",
      by: "name",
      lat: 44.4921451,
      lng: 11.3482911,
      providerId:
        "51caf9073653b22640597eb1529cfe3e4640f00102f9018f79630100000000c002019203145069617a7a612053616e746f2053746566616e6f",
      source: "geoapify",
    },
    // Wine along Via Santo Stefano
    "stop-7:a1": {
      kind: "verified",
      by: "area",
      lat: 44.4908,
      lng: 11.35,
      placesAround: 3,
      source: "geoapify",
    },
    // Spritz around Piazza Maggiore
    "stop-7:a2": {
      kind: "verified",
      by: "area",
      lat: 44.4939,
      lng: 11.3431,
      placesAround: 20,
      source: "geoapify",
    },
    // Dinner on Via Santa Caterina
    "stop-8:a1": {
      kind: "verified",
      by: "area",
      lat: 44.4931,
      lng: 11.3395,
      placesAround: 14,
      source: "geoapify",
    },
    // Late pasta on Via Zamboni
    "stop-8:a2": {
      kind: "verified",
      by: "area",
      lat: 44.4962,
      lng: 11.3505,
      placesAround: 20,
      source: "geoapify",
    },
    // Beer on Via Zamboni
    "stop-9:a2": {
      kind: "verified",
      by: "area",
      lat: 44.4968,
      lng: 11.3517,
      placesAround: 13,
      source: "geoapify",
    },
  },
  // christmas, generation 8c7c6f95-f578-4c01-80b5-365dddd1f246, 2026-12-20
  Porto: {
    // Coffee on Rua das Flores
    "stop-0:p": {
      kind: "verified",
      by: "area",
      lat: 41.1456,
      lng: -8.6119,
      placesAround: 20,
      source: "geoapify",
    },
    // Igreja de Santo Ildefonso
    "stop-1:p": {
      kind: "verified",
      by: "name",
      lat: 41.1462029,
      lng: -8.6065767,
      providerId:
        "51fd07a238913621c059490ad1c6b6924440f00102f901f3f3ba0c00000000c00201920319496772656a612064652053616e746f20496c6465666f6e736f",
      source: "geoapify",
    },
    // Palácio da Bolsa and Ribeira
    "stop-2:p": { kind: "unverified", reason: "no-match" },
    // Bacalhau on Cais da Ribeira
    "stop-3:p": {
      kind: "verified",
      by: "area",
      lat: 41.1405,
      lng: -8.6148,
      placesAround: 20,
      source: "geoapify",
    },
    // Ponte Dom Luís I
    "stop-4:p": {
      kind: "verified",
      by: "name",
      lat: 41.138383,
      lng: -8.6088624,
      providerId:
        "513487ffcfbc3721c05943a9bd88b6914440f00102f901d91de40500000000c00204920311506f6e746520446f6d204c75c3ad732049e203266f70656e7374726565746d61703a7374726565743a706f6c796c696e653a3134313039333339",
      source: "geoapify",
    },
    // Port Cellars of Vila Nova de Gaia
    "stop-5:p": { kind: "unverified", reason: "no-match" },
    // Jardim do Morro
    "stop-6:p": {
      kind: "verified",
      by: "name",
      lat: 41.137615,
      lng: -8.6087066,
      providerId:
        "51fdb73764a83721c05932384a5e9d914440f00103f901f5f8518b01000000c0020192030f4a617264696d20646f204d6f72726f",
      source: "geoapify",
    },
    // Francesinha on Rua de Santa Catarina
    "stop-7:p": {
      kind: "verified",
      by: "area",
      lat: 41.1496,
      lng: -8.6063,
      placesAround: 20,
      source: "geoapify",
    },
    // Praça de Carlos Alberto
    "stop-0:a1": {
      kind: "verified",
      by: "area",
      lat: 41.1473,
      lng: -8.6162,
      placesAround: 17,
      source: "geoapify",
    },
    // Coffee on Praça da Batalha
    "stop-0:a2": {
      kind: "verified",
      by: "area",
      lat: 41.1463,
      lng: -8.6068,
      placesAround: 20,
      source: "geoapify",
    },
    // Capela das Almas
    "stop-1:a1": {
      kind: "verified",
      by: "name",
      lat: 41.149846,
      lng: -8.605695,
      providerId:
        "5192b3b0a71d3621c059dcb75a272e934440f00102f9016bc7ca1500000000c0020192030f43686170656c206f6620536f756c73e203216f70656e7374726565746d61703a76656e75653a7761792f333635363130383539",
      source: "geoapify",
    },
    // Rua de Santa Catarina
    "stop-1:a2": {
      kind: "verified",
      by: "name",
      lat: 41.1490511,
      lng: -8.6060568,
      providerId:
        "516d09af134d3621c05967f73f1b14934440f00102f901bdc6fe1600000000c002049203155275612064652053616e7461204361746172696e61",
      source: "geoapify",
    },
    // Jardim das Virtudes
    "stop-2:a1": {
      kind: "verified",
      by: "name",
      lat: 41.1451915,
      lng: -8.6191227,
      providerId:
        "51256c89a6fd3c21c0591f1494a295924440f00101f9019b9e310000000000c0020192031d506172717565204d756e69636970616c20646173205669727475646573",
      source: "geoapify",
    },
    // Cais da Ribeira
    "stop-2:a2": {
      kind: "verified",
      by: "name",
      lat: 41.1403515,
      lng: -8.6130468,
      providerId:
        "51bcd52945e13921c059e738b709f7914440f00102f901eb0a3f0e00000000c0020492030f436169732064612052696265697261",
      source: "geoapify",
    },
    // Pastries on Rua de Mouzinho da Silveira
    "stop-3:a1": {
      kind: "verified",
      by: "area",
      lat: 41.1419,
      lng: -8.6124,
      placesAround: 20,
      source: "geoapify",
    },
    // Petiscos on Rua Fonte Taurina
    "stop-3:a2": {
      kind: "verified",
      by: "area",
      lat: 41.141,
      lng: -8.614,
      placesAround: 20,
      source: "geoapify",
    },
    // Cais de Gaia
    "stop-4:a2": {
      kind: "verified",
      by: "name",
      lat: 41.1379815,
      lng: -8.6138225,
      providerId:
        "51111956f1463a21c059fdf9b660a9914440f00103f9011a45cf6602000000c002019203104361697320646f2043686f7570656c6fe203246f70656e7374726565746d61703a76656e75653a6e6f64652f3130333134373934323636",
      source: "geoapify",
    },
    // Rua de Cima do Muro
    "stop-5:a1": {
      kind: "verified",
      by: "name",
      lat: 41.1407845,
      lng: -8.610866,
      providerId:
        "51077aa86dc33821c05951a4fb3905924440f00102f901f4bc042a00000000c002019203135275612064652043696d6120646f204d75726f",
      source: "geoapify",
    },
    // Port Tasting on Avenida de Diogo Leite
    "stop-5:a2": {
      kind: "verified",
      by: "area",
      lat: 41.1378,
      lng: -8.614,
      placesAround: 5,
      source: "geoapify",
    },
    // Rua do Infante Dom Henrique
    "stop-6:a1": {
      kind: "verified",
      by: "name",
      lat: 41.1413255,
      lng: -8.6138727,
      providerId:
        "517fd0c4854d3a21c059a14b38f416924440f00102f9018957860d00000000c0020492031b52756120646f20496e66616e746520446f6d2048656e7269717565",
      source: "geoapify",
    },
    // Miradouro da Vitória
    "stop-6:a2": {
      kind: "verified",
      by: "name",
      lat: 41.1431234,
      lng: -8.6157657,
      providerId:
        "5142ff4ea4453b21c0596b2519de51924440f00103f9010a31aba100000000c002019203154d697261646f75726f20646120566974c3b3726961",
      source: "geoapify",
    },
    // Soup on Rua do Bonjardim
    "stop-7:a1": {
      kind: "verified",
      by: "area",
      lat: 41.1487,
      lng: -8.6062,
      placesAround: 20,
      source: "geoapify",
    },
    // Wine bars on Rua da Galeria de Paris
    "stop-7:a2": {
      kind: "verified",
      by: "area",
      lat: 41.147,
      lng: -8.6128,
      placesAround: 20,
      source: "geoapify",
    },
  },
  // christmas-closures, generation 042419bf-081d-4bb9-86ca-bc4cd1f7c25d, 2026-12-19
  Kanazawa: {
    // Kenroku-en
    "stop-0:p": {
      kind: "verified",
      by: "name",
      lat: 36.5624267,
      lng: 136.6623546,
      providerId:
        "515d2b46023215614059d8721d99fd474240f00102f9011356ff0200000000c0020192030f4b656e726f6b752d656e205061726b",
      source: "geoapify",
    },
    // Coffee on Hirosaka Street
    "stop-1:p": {
      kind: "verified",
      by: "area",
      lat: 36.5636,
      lng: 136.659,
      placesAround: 6,
      source: "geoapify",
    },
    // Nagamachi Samurai District
    "stop-2:p": { kind: "unverified", reason: "no-match" },
    // Seafood bowls near Omicho
    "stop-3:p": {
      kind: "verified",
      by: "area",
      lat: 36.5718,
      lng: 136.658,
      placesAround: 20,
      source: "geoapify",
    },
    // Higashi Chaya District
    "stop-4:p": { kind: "unverified", reason: "no-match" },
    // Sai River Bank at Umenohashi
    "stop-5:p": { kind: "unverified", reason: "no-match" },
    // Oden along Katamachi
    "stop-6:p": {
      kind: "verified",
      by: "area",
      lat: 36.5632,
      lng: 136.6537,
      placesAround: 20,
      source: "geoapify",
    },
    // Oyama Shrine
    "stop-0:a1": {
      kind: "verified",
      by: "name",
      lat: 36.566036,
      lng: 136.6558803,
      providerId:
        "51e7d2aef8fc14614059e82d1ede73484240f00102f90105dd171200000000c002019203164f79616d6120536872696e65204d61696e2048616c6c",
      source: "geoapify",
    },
    // Tea along Hirosaka Street
    "stop-1:a1": {
      kind: "verified",
      by: "area",
      lat: 36.5633,
      lng: 136.6585,
      placesAround: 5,
      source: "geoapify",
    },
    // Coffee beside the Kanazawa 21st Century Museum
    "stop-1:a2": {
      kind: "verified",
      by: "area",
      lat: 36.5607,
      lng: 136.6584,
      placesAround: 6,
      source: "geoapify",
    },
    // Nomura-ke Samurai House Gardens
    "stop-2:a1": { kind: "unverified", reason: "no-match" },
    // Korinbo Streets
    "stop-2:a2": { kind: "unverified", reason: "no-match" },
    // Soba along Higashi Chaya Street
    "stop-3:a1": {
      kind: "verified",
      by: "area",
      lat: 36.5724,
      lng: 136.666,
      placesAround: 20,
      source: "geoapify",
    },
    // Sushi along Omicho Street
    "stop-3:a2": {
      kind: "verified",
      by: "area",
      lat: 36.5715,
      lng: 136.6578,
      placesAround: 20,
      source: "geoapify",
    },
    // Kazue-machi Chaya Street
    "stop-4:a1": { kind: "unverified", reason: "no-match" },
    // Sweets along Higashi Chaya Street
    "stop-4:a2": {
      kind: "verified",
      by: "area",
      lat: 36.5727,
      lng: 136.6667,
      placesAround: 13,
      source: "geoapify",
    },
    // Asano River Bank near Kazue-machi
    "stop-5:a1": { kind: "unverified", reason: "no-match" },
    // Omicho Dori Street
    "stop-5:a2": { kind: "unverified", reason: "no-match" },
    // Soba in Nagamachi
    "stop-6:a1": {
      kind: "verified",
      by: "area",
      lat: 36.5615,
      lng: 136.653,
      placesAround: 20,
      source: "geoapify",
    },
    // Izakaya along Katamachi
    "stop-6:a2": {
      kind: "verified",
      by: "area",
      lat: 36.5635,
      lng: 136.654,
      placesAround: 7,
      source: "geoapify",
    },
  },
  // christmas, generation cc8e8c7f-566d-4428-961f-6043787148ac, 2026-12-20
  Madrid: {
    // Chocolate and churros near Puerta del Sol
    "stop-0:p": {
      kind: "verified",
      by: "area",
      lat: 40.4168,
      lng: -3.7066,
      placesAround: 20,
      source: "geoapify",
    },
    // Plaza Mayor
    "stop-1:p": {
      kind: "verified",
      by: "name",
      lat: 40.4152692,
      lng: -3.7073626,
      providerId:
        "51e94e0bb9ada80dc0599e84888a27354440f00102f9015ed8684f00000000c0020192030b506c617a61204d61796f72",
      source: "geoapify",
    },
    // Vermut and tapas along Cava Baja
    "stop-2:p": {
      kind: "verified",
      by: "area",
      lat: 40.4122,
      lng: -3.7094,
      placesAround: 20,
      source: "geoapify",
    },
    // Retiro Park
    "stop-3:p": {
      kind: "verified",
      by: "name",
      lat: 40.414946,
      lng: -3.6832845,
      providerId:
        "51e2e82add5d770dc05992cd55f31c354440f00101f90121c7cf0000000000c0020192030e456c2052657469726f205061726b",
      source: "geoapify",
    },
    // Vermouth and croquetas around Plaza de Santa Ana
    "stop-4:p": {
      kind: "verified",
      by: "area",
      lat: 40.4146,
      lng: -3.7005,
      placesAround: 20,
      source: "geoapify",
    },
    // Plaza de Oriente and Calle Mayor lights
    "stop-5:p": { kind: "unverified", reason: "no-match" },
    // Tapas and raciones on Calle de Jesús
    "stop-6:p": {
      kind: "verified",
      by: "area",
      lat: 40.4133,
      lng: -3.6987,
      placesAround: 20,
      source: "geoapify",
    },
    // Late drinks along Calle de Huertas
    "stop-7:p": {
      kind: "verified",
      by: "area",
      lat: 40.4141,
      lng: -3.6998,
      placesAround: 20,
      source: "geoapify",
    },
    // Coffee and pastries on Calle de Alcalá
    "stop-0:a1": {
      kind: "verified",
      by: "area",
      lat: 40.4182,
      lng: -3.7015,
      placesAround: 18,
      source: "geoapify",
    },
    // Plaza de la Villa
    "stop-1:a1": {
      kind: "verified",
      by: "name",
      lat: 40.4152218,
      lng: -3.7103999,
      providerId:
        "5143a78c24e6ae0dc0590acbe9fc25354440f00101f901128a7b0000000000c00204920311506c617a61206465206c612056696c6c61",
      source: "geoapify",
    },
    // Vermut on Plaza de la Paja
    "stop-2:a1": {
      kind: "verified",
      by: "area",
      lat: 40.4118,
      lng: -3.7133,
      placesAround: 20,
      source: "geoapify",
    },
    // Palacio de Cristal
    "stop-3:a1": {
      kind: "verified",
      by: "name",
      lat: 40.4139577,
      lng: -3.6818361,
      providerId:
        "5184db357c66740dc059b4b6df90fc344440f00103f901bab4aeff02000000c0020192031250616c6163696f206465204372697374616c",
      source: "geoapify",
    },
    // Paseo del Prado
    "stop-3:a2": {
      kind: "verified",
      by: "name",
      lat: 40.4116187,
      lng: -3.6926875,
      providerId:
        "51b4c876be9f8a0dc0590576ebebaf344440f00102f9011203091200000000c0020492030f506173656f2064656c20507261646f",
      source: "geoapify",
    },
    // Wine on Calle del Prado
    "stop-4:a1": {
      kind: "verified",
      by: "area",
      lat: 40.4137,
      lng: -3.6992,
      placesAround: 20,
      source: "geoapify",
    },
    // Vermouth along Calle de Echegaray
    "stop-4:a2": {
      kind: "verified",
      by: "area",
      lat: 40.415,
      lng: -3.6995,
      placesAround: 20,
      source: "geoapify",
    },
    // Jardines de Sabatini
    "stop-5:a1": {
      kind: "verified",
      by: "name",
      lat: 40.4205608,
      lng: -3.7139767,
      providerId:
        "5118d9846a39b60dc05963fdb0efd4354440f00101f901fa751f0000000000c002019203144a617264696e6573206465205361626174696e69",
      source: "geoapify",
    },
    // Calle del Arenal
    "stop-5:a2": {
      kind: "verified",
      by: "name",
      lat: 40.4172614,
      lng: -3.7066282,
      providerId:
        "5166738baf2ca70dc0590c7151d268354440f00102f9018729b72000000000c0020492031043616c6c652064656c204172656e616c",
      source: "geoapify",
    },
    // Tapas on Plaza de Santa Ana
    "stop-6:a1": {
      kind: "verified",
      by: "area",
      lat: 40.4146,
      lng: -3.7005,
      placesAround: 20,
      source: "geoapify",
    },
    // Wine on Plaza de Matute
    "stop-7:a1": {
      kind: "verified",
      by: "area",
      lat: 40.4132,
      lng: -3.7021,
      placesAround: 20,
      source: "geoapify",
    },
  },
  // christmas, generation 9a5f46f6-9ed8-4271-971a-6e2cd92522d2, 2026-12-20
  Utrecht: {
    // Coffee on the Oudegracht wharves
    "stop-0:p": { kind: "unverified", reason: "too-few-places" },
    // Domplein
    "stop-1:p": {
      kind: "verified",
      by: "name",
      lat: 52.0903656,
      lng: 5.1217382,
      providerId:
        "5115b24ef0a87c1440597a579819910b4a40f00102f90108f86a0000000000c00201920308446f6d706c65696e",
      source: "geoapify",
    },
    // Kloostertuin van de Domkerk
    "stop-2:p": { kind: "unverified", reason: "no-match" },
    // Pancakes along the Oudegracht
    "stop-3:p": {
      kind: "verified",
      by: "area",
      lat: 52.0888,
      lng: 5.1198,
      placesAround: 20,
      source: "geoapify",
    },
    // Wilhelminapark
    "stop-4:p": {
      kind: "verified",
      by: "name",
      lat: 52.0883412,
      lng: 5.140572,
      providerId:
        "51e9ee3a1bf28f144059d871b2c34e0b4a40f00102f9014e5e600000000000c0020192030e57696c68656c6d696e617061726b",
      source: "geoapify",
    },
    // Dinner along Oudegracht
    "stop-5:p": {
      kind: "verified",
      by: "area",
      lat: 52.0858,
      lng: 5.1186,
      placesAround: 7,
      source: "geoapify",
    },
    // Springhaver
    "stop-0:a1": { kind: "unverified", reason: "no-match" },
    // Pandhof van de Dom
    "stop-1:a1": {
      kind: "verified",
      by: "name",
      lat: 52.0905755,
      lng: 5.1224616,
      providerId:
        "513710dc92667d144059d0285dfa970b4a40f00103f90154d61dd501000000c0020192031250616e64686f662076616e20646520446f6d",
      source: "geoapify",
    },
    // Korte Jansstraat
    "stop-1:a2": { kind: "unverified", reason: "no-match" },
    // Museumlaan
    "stop-2:a1": { kind: "unverified", reason: "no-match" },
    // Lucas Bolwerk
    "stop-2:a2": {
      kind: "verified",
      by: "name",
      lat: 52.0929333,
      lng: 5.1273154,
      providerId:
        "51cf1bddf75e82144059cc1a063de50b4a40f00102f90178f82f0a00000000c0020492030c4c75636173626f6c7765726b",
      source: "geoapify",
    },
    // Soup and bread near Nobelstraat
    "stop-3:a1": {
      kind: "verified",
      by: "area",
      lat: 52.0865,
      lng: 5.1235,
      placesAround: 13,
      source: "geoapify",
    },
    // Vredenburg
    "stop-3:a2": {
      kind: "verified",
      by: "area",
      lat: 52.0926,
      lng: 5.1147,
      placesAround: 20,
      source: "geoapify",
    },
    // Sonnenborgh Park
    "stop-4:a1": {
      kind: "verified",
      by: "name",
      lat: 52.0854876,
      lng: 5.1286329,
      providerId:
        "5131c2ca57b883144059551bf741f10a4a40f00102f9019124001400000000c0020192030b536f6e6e656e626f726768",
      source: "geoapify",
    },
    // Soup and tea on Twijnstraat
    "stop-5:a1": {
      kind: "verified",
      by: "area",
      lat: 52.0831,
      lng: 5.1203,
      placesAround: 3,
      source: "geoapify",
    },
    // Ledig Erf
    "stop-5:a2": { kind: "unverified", reason: "too-few-places" },
  },
  // christmas-closures, generation 962e7e12-88ab-46d3-8667-8453ab5238c8, 2026-12-19
  Nafplio: {
    // Coffee on Syntagma Square
    "stop-0:p": {
      kind: "verified",
      by: "area",
      lat: 37.5673,
      lng: 22.8055,
      placesAround: 8,
      source: "geoapify",
    },
    // Arvanitia Promenade
    "stop-1:p": { kind: "unverified", reason: "no-match" },
    // Meze along Staikopoulou
    "stop-2:p": {
      kind: "verified",
      by: "area",
      lat: 37.5668,
      lng: 22.8037,
      placesAround: 14,
      source: "geoapify",
    },
    // Agios Spyridon Church
    "stop-3:p": { kind: "unverified", reason: "no-match" },
    // Waterfront Promenade by the Port
    "stop-4:p": { kind: "unverified", reason: "no-match" },
    // Grilled Fish by the Port
    "stop-5:p": {
      kind: "verified",
      by: "area",
      lat: 37.5656,
      lng: 22.8029,
      placesAround: 16,
      source: "geoapify",
    },
    // Tea and Coffee on Vasileos Konstantinou
    "stop-0:a1": {
      kind: "verified",
      by: "area",
      lat: 37.5668,
      lng: 22.8042,
      placesAround: 10,
      source: "geoapify",
    },
    // Coffee and Sweets on Amalias
    "stop-0:a2": {
      kind: "verified",
      by: "area",
      lat: 37.5679,
      lng: 22.8036,
      placesAround: 5,
      source: "geoapify",
    },
    // Pefkakia Pine Path
    "stop-1:a1": { kind: "unverified", reason: "no-match" },
    // Arvanitia Beach Cafe Strip
    "stop-1:a2": {
      kind: "verified",
      by: "area",
      lat: 37.5645,
      lng: 22.8065,
      placesAround: 5,
      source: "geoapify",
    },
    // Souvlaki on Papanikolaou
    "stop-2:a1": {
      kind: "verified",
      by: "area",
      lat: 37.5672,
      lng: 22.8029,
      placesAround: 16,
      source: "geoapify",
    },
    // Taverna Tables on Bouboulinas
    "stop-2:a2": {
      kind: "verified",
      by: "area",
      lat: 37.5645,
      lng: 22.8041,
      placesAround: 8,
      source: "geoapify",
    },
    // Panagia Church
    "stop-3:a1": { kind: "unverified", reason: "no-match" },
    // Plapouta Steps
    "stop-3:a2": { kind: "unverified", reason: "no-match" },
    // Karathona Beach Path
    "stop-4:a1": { kind: "unverified", reason: "no-match" },
    // Cafe Tables on Plateia Trion Navarchon
    "stop-4:a2": {
      kind: "verified",
      by: "area",
      lat: 37.5655,
      lng: 22.8017,
      placesAround: 8,
      source: "geoapify",
    },
    // Meze on Vasilissis Olgas
    "stop-5:a1": {
      kind: "verified",
      by: "area",
      lat: 37.566,
      lng: 22.8038,
      placesAround: 11,
      source: "geoapify",
    },
    // Taverna Tables on Bouboulinas
    "stop-5:a2": {
      kind: "verified",
      by: "area",
      lat: 37.5645,
      lng: 22.8041,
      placesAround: 8,
      source: "geoapify",
    },
  },
  // christmas, generation 9f1d6825-da80-4ad0-a088-425d74714333, 2026-12-20
  Paris: {
    // Coffee on Rue de Buci
    "stop-0:p": {
      kind: "verified",
      by: "area",
      lat: 48.8537,
      lng: 2.3385,
      placesAround: 20,
      source: "geoapify",
    },
    // Jardin du Luxembourg
    "stop-1:p": {
      kind: "verified",
      by: "name",
      lat: 48.845105,
      lng: 2.333303,
      providerId:
        "51fe4465c39aaa024059d15790662c6c4840f00103f901613cc0b800000000c0020192032552756368657220c3a9636f6c65206475204a617264696e206475204c7578656d626f757267e203236f70656e7374726565746d61703a76656e75653a6e6f64652f33303939363036313133",
      source: "geoapify",
    },
    // Brasserie lunch on Rue Mouffetard
    "stop-2:p": {
      kind: "verified",
      by: "area",
      lat: 48.8431,
      lng: 2.3496,
      placesAround: 20,
      source: "geoapify",
    },
    // Pont des Arts and the Quais
    "stop-3:p": { kind: "unverified", reason: "timeout" },
    // Ile de la Cite and Notre-Dame
    "stop-4:p": {
      kind: "verified",
      by: "name",
      lat: 48.853982,
      lng: 2.347335,
      providerId:
        "519e0c8e9257c7024059b4af3c484f6d4840f00103f9018157ac2001000000c00201920319436974c3a9202d20506172766973204e6f7472652d44616d65e203236f70656e7374726565746d61703a76656e75653a6e6f64652f34383433313332383031",
      source: "geoapify",
    },
    // Bistro dinner on Rue de Seine
    "stop-5:p": {
      kind: "verified",
      by: "area",
      lat: 48.8548,
      lng: 2.3366,
      placesAround: 20,
      source: "geoapify",
    },
    // Jardin du Luxembourg Gate Coffee
    "stop-0:a1": {
      kind: "verified",
      by: "area",
      lat: 48.8517,
      lng: 2.3347,
      placesAround: 13,
      source: "geoapify",
    },
    // Cafe on Boulevard Saint-Germain
    "stop-0:a2": {
      kind: "verified",
      by: "area",
      lat: 48.8541,
      lng: 2.3338,
      placesAround: 15,
      source: "geoapify",
    },
    // Place Saint-Sulpice
    "stop-1:a2": {
      kind: "verified",
      by: "name",
      lat: 48.8508819,
      lng: 2.3337498,
      providerId:
        "51515fe00385ab02405911a1b6b2e96c4840f00101f90111e60e0000000000c00204920313506c616365205361696e742d53756c70696365",
      source: "geoapify",
    },
    // Place de la Contrescarpe
    "stop-2:a1": {
      kind: "verified",
      by: "area",
      lat: 48.8451,
      lng: 2.3517,
      placesAround: 20,
      source: "geoapify",
    },
    // Rue Cardinal Lemoine
    "stop-2:a2": {
      kind: "verified",
      by: "area",
      lat: 48.8466,
      lng: 2.351,
      placesAround: 20,
      source: "geoapify",
    },
    // Square du Vert-Galant
    "stop-3:a1": {
      kind: "verified",
      by: "name",
      lat: 48.8572551,
      lng: 2.3406945,
      providerId:
        "51a56abb09beb9024059246afd88ba6d4840f00103f90144f73afa01000000c0020192031553717561726520647520566572742d47616c616e74",
      source: "geoapify",
    },
    // Pont Neuf
    "stop-3:a2": {
      kind: "verified",
      by: "name",
      lat: 48.8567753,
      lng: 2.3410884,
      providerId:
        "51175c188e8cba024059a3c222d0aa6d4840f00102f901db0ebb2800000000c00201920309506f6e74204e657566",
      source: "geoapify",
    },
    // Place Dauphine
    "stop-4:a1": {
      kind: "verified",
      by: "name",
      lat: 48.8564248,
      lng: 2.3422861,
      providerId:
        "51ca00ab7e00bd024059debded539f6d4840f00102f901a461310300000000c0020492030e506c616365204461757068696e65",
      source: "geoapify",
    },
    // Quai de Montebello
    "stop-4:a2": {
      kind: "verified",
      by: "name",
      lat: 48.8518802,
      lng: 2.349325,
      providerId:
        "51cf66d5e76acb024059128e0f690a6d4840f00102f901c3a43d0000000000c0020492031251756169206465204d6f6e746562656c6c6f",
      source: "geoapify",
    },
    // Rue Jacob
    "stop-5:a1": {
      kind: "verified",
      by: "area",
      lat: 48.8559,
      lng: 2.3366,
      placesAround: 20,
      source: "geoapify",
    },
    // Rue de Buci
    "stop-5:a2": {
      kind: "verified",
      by: "area",
      lat: 48.8537,
      lng: 2.3385,
      placesAround: 20,
      source: "geoapify",
    },
  },
  // christmas, generation a13d2fd1-2f24-4097-9eee-9ce591f66e36, 2026-12-19
  Tokyo: {
    // Coffee on Kaminarimon-dori
    "stop-0:p": {
      kind: "verified",
      by: "area",
      lat: 35.7112,
      lng: 139.7959,
      placesAround: 20,
      source: "geoapify",
    },
    // Senso-ji
    "stop-1:p": {
      kind: "verified",
      by: "name",
      lat: 35.71475,
      lng: 139.7968,
      providerId:
        "517daeb6627f79614059736891ed7cdb4140c0020192030953656e73c58d204a69e2031767656f6e616d65733a76656e75653a3130393636373037",
      source: "geoapify",
    },
    // Sumida River Terrace
    "stop-2:p": {
      kind: "verified",
      by: "name",
      lat: 35.7107049,
      lng: 139.800384,
      providerId:
        "51bc07e8be9c79614059b14dcf60f8da4140f00102f90103bbcc3200000000c0020492031453756d6964612d72697665722074657272616365",
      source: "geoapify",
    },
    // Soba on Kappabashi-dori
    "stop-3:p": {
      kind: "verified",
      by: "area",
      lat: 35.7143,
      lng: 139.7885,
      placesAround: 14,
      source: "geoapify",
    },
    // Yoyogi Park
    "stop-4:p": {
      kind: "verified",
      by: "name",
      lat: 35.6714052,
      lng: 139.6951716,
      providerId:
        "5175e382d83e76614059a32e089bf0d54140f00101f901bc142f0100000000c0020192030b596f796f6769205061726b",
      source: "geoapify",
    },
    // Shibuya Crossing
    "stop-5:p": {
      kind: "verified",
      by: "name",
      lat: 35.6594951,
      lng: 139.7004982,
      providerId:
        "51057d337b6a76614059a62fdf556ad44140f00102f9017036954f00000000c002019203195368696275796120536372616d626c652043726f7373696e67",
      source: "geoapify",
    },
    // Yakitori along Ebisu Yokocho
    "stop-6:p": {
      kind: "verified",
      by: "area",
      lat: 35.6469,
      lng: 139.7101,
      placesAround: 20,
      source: "geoapify",
    },
    // Beer in Nonbei Yokocho
    "stop-7:p": {
      kind: "verified",
      by: "area",
      lat: 35.6586,
      lng: 139.7013,
      placesAround: 20,
      source: "geoapify",
    },
    // Omotesando Keyaki Avenue
    "stop-8:p": { kind: "unverified", reason: "no-match" },
    // Asakusa Culture Tourist Information Center
    "stop-0:a1": { kind: "unverified", reason: "no-match" },
    // Asakusa Nakamise-dori
    "stop-0:a2": { kind: "unverified", reason: "no-match" },
    // Asakusa Shrine
    "stop-1:a1": {
      kind: "verified",
      by: "name",
      lat: 35.7148087,
      lng: 139.7974977,
      providerId:
        "515484e5198579614059b9b2fad97edb4140f00102f90153617c0500000000c0020192030e4173616b75736120536872696e65",
      source: "geoapify",
    },
    // Nakamise-dori to Hozomon
    "stop-1:a2": {
      kind: "verified",
      by: "name",
      lat: 35.712412,
      lng: 139.796506,
      providerId:
        "512ba226fa7c7961405994a3005130db4140c0020492030f4e616b616d69736520537472656574e203266f70656e7374726565746d61703a7374726565743a706f6c796c696e653a3138363833363139",
      source: "geoapify",
    },
    // Sumida Park
    "stop-2:a1": {
      kind: "verified",
      by: "name",
      lat: 35.7155065,
      lng: 139.8031428,
      providerId:
        "5192808758b379614059a7c98cb795db4140f00101f901d735d90000000000c0020192030b53756d696461205061726b",
      source: "geoapify",
    },
    // Tokyo Mizube Cruise Pier
    "stop-2:a2": { kind: "unverified", reason: "no-match" },
    // Tea on Kappabashi-dori
    "stop-3:a1": {
      kind: "verified",
      by: "area",
      lat: 35.7138,
      lng: 139.7882,
      placesAround: 12,
      source: "geoapify",
    },
    // Ramen on Kappabashi-dori
    "stop-3:a2": {
      kind: "verified",
      by: "area",
      lat: 35.7146,
      lng: 139.7888,
      placesAround: 15,
      source: "geoapify",
    },
    // Meiji Jingu Inner Garden
    "stop-4:a1": { kind: "unverified", reason: "no-match" },
    // Takeshita-dori
    "stop-4:a2": { kind: "unverified", reason: "no-match" },
    // Shibuya Sky Observation Deck
    "stop-5:a1": { kind: "unverified", reason: "no-match" },
    // Center Gai
    "stop-5:a2": { kind: "unverified", reason: "no-match" },
    // Tea and sweets near Ebisu Garden Place
    "stop-6:a1": { kind: "unverified", reason: "too-few-places" },
    // Beer on Dogenzaka
    "stop-7:a2": {
      kind: "verified",
      by: "area",
      lat: 35.6583,
      lng: 139.6991,
      placesAround: 20,
      source: "geoapify",
    },
    // Omotesando Hills
    "stop-8:a2": { kind: "unverified", reason: "no-match" },
  },
  // christmas, generation 6daadfe5-d7eb-434d-b8d7-1b6b19f314fc, 2026-12-19
  Rome: {
    // Coffee on Piazza della Rotonda
    "stop-0:p": {
      kind: "verified",
      by: "area",
      lat: 41.8986,
      lng: 12.4768,
      placesAround: 15,
      source: "geoapify",
    },
    // Pantheon
    "stop-1:p": {
      kind: "verified",
      by: "name",
      lat: 41.898616,
      lng: 12.4768334,
      providerId:
        "51ee47e58123f4284059c7d45dd905f34440f00101f901067d330000000000c0020192030850616e7468656f6e",
      source: "geoapify",
    },
    // Piazza Navona
    "stop-2:p": {
      kind: "verified",
      by: "name",
      lat: 41.8989282,
      lng: 12.4731178,
      providerId:
        "519a4f0c7f3cf2284059e0394a1410f34440f00102f90162ce400000000000c0020192030d5069617a7a61204e61766f6e61",
      source: "geoapify",
    },
    // Supplì and pizza al taglio near Campo de' Fiori
    "stop-3:p": {
      kind: "verified",
      by: "area",
      lat: 41.8956,
      lng: 12.4722,
      placesAround: 20,
      source: "geoapify",
    },
    // Jewish Ghetto
    "stop-4:p": {
      kind: "verified",
      by: "name",
      lat: 41.8925,
      lng: 12.4775,
      providerId:
        "5114ae47e17af42840590ad7a3703df24440c0020192030647686574746fe2031767656f6e616d65733a76656e75653a3131383232333234",
      source: "geoapify",
    },
    // Lungotevere and Ponte Sisto
    "stop-5:p": { kind: "unverified", reason: "no-match" },
    // Santa Maria in Trastevere
    "stop-6:p": {
      kind: "verified",
      by: "name",
      lat: 41.8894229,
      lng: 12.469501,
      providerId:
        "51ebe0606f62f028405920e80d9cd8f14440f00102f9010fd40f0300000000c00201920325426173696c6963612064692053616e7461204d6172696120696e2054726173746576657265",
      source: "geoapify",
    },
    // Aperitivo on Piazza di Santa Maria in Trastevere
    "stop-7:p": {
      kind: "verified",
      by: "area",
      lat: 41.8897,
      lng: 12.4702,
      placesAround: 12,
      source: "geoapify",
    },
    // Cacio e pepe along Via della Scala
    "stop-8:p": {
      kind: "verified",
      by: "area",
      lat: 41.8905,
      lng: 12.4687,
      placesAround: 20,
      source: "geoapify",
    },
    // Coffee on Via della Maddalena
    "stop-0:a1": {
      kind: "verified",
      by: "area",
      lat: 41.8997,
      lng: 12.4783,
      placesAround: 16,
      source: "geoapify",
    },
    // Sant'Ignazio di Loyola
    "stop-1:a1": {
      kind: "verified",
      by: "name",
      lat: 41.8987497,
      lng: 12.4798081,
      providerId:
        "5138b64368a9f52840591965ec3a0af34440f00102f90193c76b0100000000c00201920332436875726368206f662053742e2049676e6174697573206f66204c6f796f6c612061742043616d707573204d617274697573",
      source: "geoapify",
    },
    // Piazza di Sant'Eustachio
    "stop-2:a1": {
      kind: "verified",
      by: "name",
      lat: 41.8983538,
      lng: 12.475402,
      providerId:
        "51efe714e467f3284059619edf41fdf24440f00102f901616bac0700000000c002049203185069617a7a612064692053616e742745757374616368696f",
      source: "geoapify",
    },
    // Piazza Navona fountains
    "stop-2:a2": {
      kind: "verified",
      by: "name",
      lat: 41.8989282,
      lng: 12.4731178,
      providerId:
        "519a4f0c7f3cf2284059e0394a1410f34440f00102f90162ce400000000000c0020192030d5069617a7a61204e61766f6e61",
      source: "geoapify",
    },
    // Via dei Giubbonari
    "stop-3:a1": {
      kind: "verified",
      by: "area",
      lat: 41.8941,
      lng: 12.4727,
      placesAround: 20,
      source: "geoapify",
    },
    // Piazza Campo de' Fiori
    "stop-3:a2": {
      kind: "verified",
      by: "area",
      lat: 41.8957,
      lng: 12.4723,
      placesAround: 20,
      source: "geoapify",
    },
    // Portico d'Ottavia
    "stop-4:a1": { kind: "unverified", reason: "no-match" },
    // Via del Portico d'Ottavia
    "stop-4:a2": {
      kind: "verified",
      by: "area",
      lat: 41.8926,
      lng: 12.4762,
      placesAround: 20,
      source: "geoapify",
    },
    // Isola Tiberina
    "stop-5:a1": {
      kind: "verified",
      by: "name",
      lat: 41.8903339,
      lng: 12.4757678,
      providerId:
        "51d0fa4ad697f328405994821376f6f14440f00103f901198e6a5000000000c0020192030e49736f6c61205469626572696e61e203236f70656e7374726565746d61703a76656e75653a6e6f64652f31333439313630343733",
      source: "geoapify",
    },
    // Campo de' Fiori in the late afternoon
    "stop-5:a2": { kind: "unverified", reason: "no-match" },
    // San Francesco a Ripa
    "stop-6:a1": {
      kind: "verified",
      by: "name",
      lat: 41.88525,
      lng: 12.47326,
      providerId:
        "518a027d224ff22840595a643bdf4ff14440c0020192031453616e204672616e636573636f20612052697061e2031667656f6e616d65733a76656e75653a39343132383636",
      source: "geoapify",
    },
    // Piazza di Santa Maria in Trastevere
    "stop-6:a2": {
      kind: "verified",
      by: "name",
      lat: 41.8897404,
      lng: 12.4703225,
      providerId:
        "515b25581ccef028405909f76f03e3f14440f00102f901adc7260c00000000c002049203235069617a7a612064692053616e7461204d6172696120696e2054726173746576657265",
      source: "geoapify",
    },
    // Wine on Via della Paglia
    "stop-7:a1": {
      kind: "verified",
      by: "area",
      lat: 41.8893,
      lng: 12.4693,
      placesAround: 10,
      source: "geoapify",
    },
    // Spritz on Via della Scala
    "stop-7:a2": {
      kind: "verified",
      by: "area",
      lat: 41.8902,
      lng: 12.4692,
      placesAround: 15,
      source: "geoapify",
    },
    // Trattoria on Via della Pelliccia
    "stop-8:a1": {
      kind: "verified",
      by: "area",
      lat: 41.8891,
      lng: 12.4709,
      placesAround: 20,
      source: "geoapify",
    },
  },
  // christmas, generation 8dfec598-cb49-473a-b6a0-235c8061f8a5, 2026-12-19
  "New York": {
    // Coffee on Bleecker Street
    "stop-0:p": {
      kind: "verified",
      by: "area",
      lat: 40.7312,
      lng: -74.0027,
      placesAround: 13,
      source: "geoapify",
    },
    // Washington Square Park
    "stop-1:p": { kind: "unverified", reason: "no-match" },
    // Slices and Sandwiches along University Place
    "stop-2:p": {
      kind: "verified",
      by: "area",
      lat: 40.7338,
      lng: -73.9946,
      placesAround: 20,
      source: "geoapify",
    },
    // Union Square Park
    "stop-3:p": { kind: "unverified", reason: "no-match" },
    // Madison Square Park
    "stop-4:p": {
      kind: "verified",
      by: "name",
      lat: 40.742203,
      lng: -73.9879655,
      providerId:
        "51e204a6d33a7f52c0591eff0582005f4440f00102f901566a5d0100000000c002019203134d616469736f6e20537175617265205061726b",
      source: "geoapify",
    },
    // The High Line
    "stop-5:p": { kind: "unverified", reason: "no-match" },
    // Late Dinners along Orchard Street
    "stop-6:p": {
      kind: "verified",
      by: "area",
      lat: 40.7192,
      lng: -73.9897,
      placesAround: 20,
      source: "geoapify",
    },
    // Cocktails on Ludlow Street
    "stop-7:p": {
      kind: "verified",
      by: "area",
      lat: 40.7201,
      lng: -73.9884,
      placesAround: 20,
      source: "geoapify",
    },
    // Coffee along Bedford Street
    "stop-0:a2": {
      kind: "verified",
      by: "area",
      lat: 40.7314,
      lng: -74.0043,
      placesAround: 9,
      source: "geoapify",
    },
    // Judson Memorial Church
    "stop-1:a1": {
      kind: "verified",
      by: "name",
      lat: 40.7302092,
      lng: -73.9983923,
      providerId:
        "510245d1a8e57f52c059819ebc7e775d4440f00102f9019ab7ca0e00000000c002019203164a7564736f6e204d656d6f7269616c20436875726368",
      source: "geoapify",
    },
    // Washington Square Arch and Fountain Plaza
    "stop-1:a2": { kind: "unverified", reason: "no-match" },
    // Bakeries and Soup along East 9th Street
    "stop-2:a1": {
      kind: "verified",
      by: "area",
      lat: 40.7312,
      lng: -73.9893,
      placesAround: 20,
      source: "geoapify",
    },
    // Burgers and Beer on Third Avenue
    "stop-2:a2": {
      kind: "verified",
      by: "area",
      lat: 40.7326,
      lng: -73.9871,
      placesAround: 20,
      source: "geoapify",
    },
    // Grace Church
    "stop-3:a1": {
      kind: "verified",
      by: "name",
      lat: 40.7319675,
      lng: -73.9908962,
      providerId:
        "51c32ee5d76a7f52c059111e6d1cb15d4440f00102f90123dc970900000000c0020192030c477261636520436875726368",
      source: "geoapify",
    },
    // Union Square Greenmarket Edge
    "stop-3:a2": { kind: "unverified", reason: "no-match" },
    // Eataly Plaza Edge
    "stop-4:a1": {
      kind: "verified",
      by: "name",
      lat: 40.742213,
      lng: -73.9895802,
      providerId:
        "513af13048557f52c05941d5e8d5005f4440f00103f901b113ee1a01000000c00201920306456174616c79e203236f70656e7374726565746d61703a76656e75653a6e6f64652f34373436373737353231",
      source: "geoapify",
    },
    // Madison Avenue Church Garden
    "stop-4:a2": { kind: "unverified", reason: "no-match" },
    // Chelsea Waterside Park
    "stop-5:a1": {
      kind: "verified",
      by: "name",
      lat: 40.7491438,
      lng: -74.0071317,
      providerId:
        "51f49084d8748052c0592680acf1e35f4440f00103f90112f9a83203000000c002019203164368656c73656120576174657273696465205061726b",
      source: "geoapify",
    },
    // Chelsea Market Passage
    "stop-5:a2": { kind: "unverified", reason: "no-match" },
    // Dumplings and Noodles on Eldridge Street
    "stop-6:a1": {
      kind: "verified",
      by: "area",
      lat: 40.7185,
      lng: -73.9915,
      placesAround: 20,
      source: "geoapify",
    },
    // Late Tapas and Wine on Rivington Street
    "stop-6:a2": {
      kind: "verified",
      by: "area",
      lat: 40.7206,
      lng: -73.9879,
      placesAround: 20,
      source: "geoapify",
    },
    // Wine Bars on Stanton Street
    "stop-7:a1": {
      kind: "verified",
      by: "area",
      lat: 40.7208,
      lng: -73.9871,
      placesAround: 19,
      source: "geoapify",
    },
    // Late Bars along Rivington Street
    "stop-7:a2": {
      kind: "verified",
      by: "area",
      lat: 40.7205,
      lng: -73.9885,
      placesAround: 19,
      source: "geoapify",
    },
  },
  // christmas-closures, generation b2156d17-2970-4def-bffe-42cafde4dcfa, 2026-12-20
  Amsterdam: {
    // Coffee on Prinsengracht
    "stop-0:p": {
      kind: "verified",
      by: "area",
      lat: 52.3745,
      lng: 4.8838,
      placesAround: 10,
      source: "geoapify",
    },
    // Jordaan lanes
    "stop-1:p": { kind: "unverified", reason: "no-match" },
    // Soup and sandwiches in the Nine Streets
    "stop-2:p": {
      kind: "verified",
      by: "area",
      lat: 52.3698,
      lng: 4.8885,
      placesAround: 20,
      source: "geoapify",
    },
    // Begijnhof
    "stop-3:p": { kind: "unverified", reason: "no-match" },
    // Herengracht canal walk
    "stop-4:p": { kind: "unverified", reason: "no-match" },
    // Stamppot on Reestraat
    "stop-5:p": {
      kind: "verified",
      by: "area",
      lat: 52.3711,
      lng: 4.8872,
      placesAround: 20,
      source: "geoapify",
    },
    // Westerkerk and the Prinsengracht by night
    "stop-6:p": {
      kind: "verified",
      by: "name",
      lat: 52.372828,
      lng: 4.882692,
      providerId:
        "5169c36169e0871340593c84f1d3b82f4a40c0020492030d5072696e73656e677261636874e203256f70656e7374726565746d61703a7374726565743a706f6c796c696e653a33323636373237",
      source: "geoapify",
    },
    // Coffee on Egelantiersgracht
    "stop-0:a1": {
      kind: "verified",
      by: "area",
      lat: 52.3763,
      lng: 4.8808,
      placesAround: 6,
      source: "geoapify",
    },
    // Coffee on Haarlemmerstraat
    "stop-0:a2": {
      kind: "verified",
      by: "area",
      lat: 52.3808,
      lng: 4.8884,
      placesAround: 10,
      source: "geoapify",
    },
    // Negen Straatjes shopping lanes
    "stop-1:a2": { kind: "unverified", reason: "no-match" },
    // Soup on Prinsengracht near Berenstraat
    "stop-2:a1": {
      kind: "verified",
      by: "area",
      lat: 52.3718,
      lng: 4.8851,
      placesAround: 20,
      source: "geoapify",
    },
    // Cheese toasties on Reestraat
    "stop-2:a2": {
      kind: "verified",
      by: "area",
      lat: 52.3711,
      lng: 4.8872,
      placesAround: 20,
      source: "geoapify",
    },
    // Westerkerk
    "stop-3:a1": {
      kind: "verified",
      by: "name",
      lat: 52.3745473,
      lng: 4.8839863,
      providerId:
        "51bc7262b433891340590e277a2af12f4a40f00102f90189c0e90500000000c0020192030a5765737465726b65726b",
      source: "geoapify",
    },
    // Spui square
    "stop-3:a2": { kind: "unverified", reason: "no-match" },
    // Keizersgracht quay
    "stop-4:a1": {
      kind: "verified",
      by: "name",
      lat: 52.373601,
      lng: 4.885291,
      providerId:
        "51c5c551b9898a1340595f605628d22f4a40c0020492030d4b65697a657273677261636874e203256f70656e7374726565746d61703a7374726565743a706f6c796c696e653a33323636373934",
      source: "geoapify",
    },
    // Reguliersgracht and Thorbeckeplein
    "stop-4:a2": { kind: "unverified", reason: "no-match" },
    // Pea soup on Prinsengracht
    "stop-5:a1": {
      kind: "verified",
      by: "area",
      lat: 52.3745,
      lng: 4.8838,
      placesAround: 20,
      source: "geoapify",
    },
    // Pancakes on Leidsestraat
    "stop-5:a2": {
      kind: "verified",
      by: "area",
      lat: 52.3665,
      lng: 4.8875,
      placesAround: 20,
      source: "geoapify",
    },
    // Prinsengracht quay near Westerkerk
    "stop-6:a1": {
      kind: "verified",
      by: "name",
      lat: 52.372828,
      lng: 4.882692,
      providerId:
        "5169c36169e0871340593c84f1d3b82f4a40c0020492030d5072696e73656e677261636874e203256f70656e7374726565746d61703a7374726565743a706f6c796c696e653a33323636373237",
      source: "geoapify",
    },
  },
  // christmas, generation c11a160b-9b99-41f6-91be-90b26f6b4d2f, 2026-12-19
  Barcelona: {
    // Coffee on Passeig del Born
    "stop-0:p": {
      kind: "verified",
      by: "area",
      lat: 41.3849,
      lng: 2.1824,
      placesAround: 20,
      source: "geoapify",
    },
    // Santa Maria del Mar
    "stop-1:p": {
      kind: "verified",
      by: "name",
      lat: 41.3837802,
      lng: 2.1820062,
      providerId:
        "51985aa5aabf7401405919eda7b51fb14440f00102f901372b0e0300000000c0020192031353616e7461204d617269612064656c204d6172",
      source: "geoapify",
    },
    // Tapas along Carrer de Montcada
    "stop-2:p": {
      kind: "verified",
      by: "area",
      lat: 41.3846,
      lng: 2.1812,
      placesAround: 20,
      source: "geoapify",
    },
    // Parc de la Ciutadella
    "stop-3:p": {
      kind: "verified",
      by: "name",
      lat: 41.388416,
      lng: 2.1862546,
      providerId:
        "5124d63d0d737d0140591f9f909db7b14440f00101f9016724040000000000c0020192031550617263206465206c6120436975746164656c6c61",
      source: "geoapify",
    },
    // Passeig Maritim de la Barceloneta
    "stop-4:p": {
      kind: "verified",
      by: "name",
      lat: 41.3789393,
      lng: 2.1921639,
      providerId:
        "5147c60f3a8d89014059a6553e1581b04440f00102f9014cfe5e4200000000c0020492032250617373656967204d6172c3ad74696d206465206c612042617263656c6f6e657461",
      source: "geoapify",
    },
    // Vermouth in the Barri Gotic
    "stop-5:p": {
      kind: "verified",
      by: "area",
      lat: 41.3825,
      lng: 2.1769,
      placesAround: 20,
      source: "geoapify",
    },
    // Placa Reial
    "stop-6:p": {
      kind: "verified",
      by: "name",
      lat: 41.3800985,
      lng: 2.1752608,
      providerId:
        "51982a6222ef660140591c615111a7b04440f00102f901d616402000000000c0020192030c526f79616c20537175617265",
      source: "geoapify",
    },
    // Late dinner around Placa de les Olles
    "stop-7:p": {
      kind: "verified",
      by: "area",
      lat: 41.3835,
      lng: 2.1834,
      placesAround: 20,
      source: "geoapify",
    },
    // Cocktails along Carrer dels Banys Vells
    "stop-8:p": {
      kind: "verified",
      by: "area",
      lat: 41.3842,
      lng: 2.1815,
      placesAround: 20,
      source: "geoapify",
    },
    // Plaça Sant Felip Neri
    "stop-0:a1": {
      kind: "verified",
      by: "name",
      lat: 41.383233,
      lng: 2.175224,
      providerId:
        "5160cb2bd7db66014059bddf68c70db14440c002049203194361727265722064652053616e742046656c6970204e657269e203266f70656e7374726565746d61703a7374726565743a706f6c796c696e653a3133373439313035",
      source: "geoapify",
    },
    // Museu Picasso
    "stop-1:a1": {
      kind: "verified",
      by: "name",
      lat: 41.3851039,
      lng: 2.1812015,
      providerId:
        "519fe3a3c51973014059f107a8154bb14440f00102f90111f7420b00000000c0020192030e5069636173736f204d757365756d",
      source: "geoapify",
    },
    // Mercat de Santa Caterina
    "stop-1:a2": {
      kind: "verified",
      by: "name",
      lat: 41.3861363,
      lng: 2.1785048,
      providerId:
        "51a26eb1ec936d01405933260eea6cb14440f00102f90156a0e70100000000c002019203184d65726361742064652053616e7461204361746572696e61",
      source: "geoapify",
    },
    // Plaça de Sant Agustí Vell
    "stop-2:a1": {
      kind: "verified",
      by: "area",
      lat: 41.3858,
      lng: 2.1796,
      placesAround: 20,
      source: "geoapify",
    },
    // Bars along Carrer dels Banys Vells
    "stop-2:a2": {
      kind: "verified",
      by: "area",
      lat: 41.3842,
      lng: 2.1815,
      placesAround: 20,
      source: "geoapify",
    },
    // Arc de Triomf promenade
    "stop-3:a1": {
      kind: "verified",
      by: "name",
      lat: 41.3921143,
      lng: 2.1809092,
      providerId:
        "513b5dcc858072014059a06527cd30b24440f00103f9018b23c33901000000c0020192030d417263206465205472696f6d66e203236f70656e7374726565746d61703a76656e75653a6e6f64652f35323634303537323237",
      source: "geoapify",
    },
    // Zoo de Barcelona
    "stop-3:a2": { kind: "unverified", reason: "no-match" },
    // Parc de la Barceloneta
    "stop-4:a1": { kind: "unverified", reason: "no-match" },
    // Plaça Sant Jaume
    "stop-5:a1": {
      kind: "verified",
      by: "name",
      lat: 41.3826498,
      lng: 2.1769912,
      providerId:
        "513870bd5c7a6a01405915692cabfab04440f00101f9015f781d0100000000c0020192031153616e74204a61756d6520537175617265",
      source: "geoapify",
    },
    // Cocktails along Carrer d'Escudellers
    "stop-5:a2": {
      kind: "verified",
      by: "area",
      lat: 41.379,
      lng: 2.1757,
      placesAround: 20,
      source: "geoapify",
    },
    // Plaça de Sant Jaume
    "stop-6:a1": {
      kind: "verified",
      by: "name",
      lat: 41.3826498,
      lng: 2.1769912,
      providerId:
        "513870bd5c7a6a01405915692cabfab04440f00101f9015f781d0100000000c0020192031153616e74204a61756d6520537175617265",
      source: "geoapify",
    },
    // Carrer d'Escudellers
    "stop-6:a2": {
      kind: "verified",
      by: "area",
      lat: 41.379,
      lng: 2.1757,
      placesAround: 20,
      source: "geoapify",
    },
    // Tapas around Placa de Sant Agustí Vell
    "stop-7:a1": {
      kind: "verified",
      by: "area",
      lat: 41.3858,
      lng: 2.1796,
      placesAround: 20,
      source: "geoapify",
    },
    // Carrer de l'Argenteria
    "stop-7:a2": {
      kind: "verified",
      by: "area",
      lat: 41.3835,
      lng: 2.1815,
      placesAround: 20,
      source: "geoapify",
    },
    // Plaça de Sant Agustí Vell
    "stop-8:a1": {
      kind: "verified",
      by: "area",
      lat: 41.3858,
      lng: 2.1796,
      placesAround: 20,
      source: "geoapify",
    },
    // Carrer de l'Argenteria
    "stop-8:a2": {
      kind: "verified",
      by: "area",
      lat: 41.3835,
      lng: 2.1815,
      placesAround: 20,
      source: "geoapify",
    },
  },
  // christmas, generation 173a9edf-f810-4666-a39e-105fdadab0a0, 2026-12-25
  Seoul: {
    // Coffee in Samcheong-dong
    "stop-0:p": {
      kind: "verified",
      by: "area",
      lat: 37.5851,
      lng: 126.9815,
      placesAround: 12,
      source: "geoapify",
    },
    // Bukchon Hanok Village
    "stop-1:p": { kind: "unverified", reason: "no-match" },
    // Mandu on Tongui-dong
    "stop-2:p": {
      kind: "verified",
      by: "area",
      lat: 37.5792,
      lng: 126.9712,
      placesAround: 20,
      source: "geoapify",
    },
    // Gyeongbokgung Wall Walk
    "stop-3:p": { kind: "unverified", reason: "no-match" },
    // Seochon
    "stop-4:p": { kind: "unverified", reason: "no-match" },
    // Cheonggyecheon Stream Walk
    "stop-5:p": { kind: "unverified", reason: "no-match" },
    // Grilled Pork along Euljiro
    "stop-6:p": {
      kind: "verified",
      by: "area",
      lat: 37.5663,
      lng: 126.9917,
      placesAround: 20,
      source: "geoapify",
    },
    // Beer and Anju in Ikseon-dong
    "stop-7:p": {
      kind: "verified",
      by: "area",
      lat: 37.5743,
      lng: 126.9905,
      placesAround: 14,
      source: "geoapify",
    },
    // Late Coffee and Tea on Jongno 3-ga
    "stop-8:p": {
      kind: "verified",
      by: "area",
      lat: 37.571,
      lng: 126.9917,
      placesAround: 10,
      source: "geoapify",
    },
    // Samcheong-dong Park Path
    "stop-0:a1": { kind: "unverified", reason: "no-match" },
    // Bakeries on Samcheong-ro
    "stop-0:a2": {
      kind: "verified",
      by: "area",
      lat: 37.5841,
      lng: 126.9819,
      placesAround: 15,
      source: "geoapify",
    },
    // Bukchon Cultural Center
    "stop-1:a1": { kind: "unverified", reason: "no-match" },
    // Anguk Station Crossroads
    "stop-1:a2": { kind: "unverified", reason: "no-match" },
    // Sajik Park Hill Path
    "stop-3:a1": { kind: "unverified", reason: "no-match" },
    // Gwanghwamun Square
    "stop-3:a2": {
      kind: "verified",
      by: "name",
      lat: 37.5727839,
      lng: 126.9768558,
      providerId:
        "511b7a30ce84be5f405971169bfb50c94240f00101f901638f560000000000c002019203124777616e676877616d756e20537175617265",
      source: "geoapify",
    },
    // Seochon Lane Courtyards
    "stop-4:a1": { kind: "unverified", reason: "no-match" },
    // Tongin Market
    "stop-4:a2": {
      kind: "verified",
      by: "name",
      lat: 37.5807552,
      lng: 126.9699963,
      providerId:
        "516d6f5c6b14be5f4059b07db72f56ca4240f00102f90198b84e1200000000c0020192030d546f6e67696e204d61726b6574",
      source: "geoapify",
    },
    // Cheonggye Plaza
    "stop-5:a1": {
      kind: "verified",
      by: "name",
      lat: 37.5692125,
      lng: 126.9779831,
      providerId:
        "519ba26d4697be5f4059b9fc87f4dbc84240f00102f9013d7a6e0f00000000c0020192030f4368656f6e6767796520506c617a61",
      source: "geoapify",
    },
    // Hot Pot and Stews near Euljiro 3-ga
    "stop-6:a1": {
      kind: "verified",
      by: "area",
      lat: 37.5665,
      lng: 126.992,
      placesAround: 20,
      source: "geoapify",
    },
    // Pubs and Chicken Along Euljiro Alleys
    "stop-6:a2": {
      kind: "verified",
      by: "area",
      lat: 37.5662,
      lng: 126.9914,
      placesAround: 20,
      source: "geoapify",
    },
    // Tea Rooms in Ikseon-dong
    "stop-7:a1": {
      kind: "verified",
      by: "area",
      lat: 37.574,
      lng: 126.9908,
      placesAround: 20,
      source: "geoapify",
    },
    // Makgeolli Bars on Jongno 3-ga
    "stop-7:a2": { kind: "unverified", reason: "too-few-places" },
    // Jogyesa Temple Gate
    "stop-8:a1": {
      kind: "verified",
      by: "name",
      lat: 37.5739,
      lng: 126.9818,
      providerId:
        "519fcdaacfd5be5f40595396218e75c94240c002019203074a6f6779657361e2031667656f6e616d65733a76656e75653a36383030353832",
      source: "geoapify",
    },
    // Late Night Pojangmacha on Jongno
    "stop-8:a2": {
      kind: "verified",
      by: "area",
      lat: 37.5705,
      lng: 126.9912,
      placesAround: 20,
      source: "geoapify",
    },
  },
  // christmas-closures, generation 9cd1a6db-6eab-4699-b624-9a4459bfc99c, 2026-12-19
  London: {
    // Coffee on Neal Street
    "stop-0:p": {
      kind: "verified",
      by: "area",
      lat: 51.5145,
      lng: -0.1247,
      placesAround: 20,
      source: "geoapify",
    },
    // Victoria Embankment Gardens
    "stop-1:p": {
      kind: "verified",
      by: "name",
      lat: 51.508777,
      lng: -0.12085,
      providerId:
        "51c7bab88d06f0bebf597ffacf9a1fc14940f00102f90193e9400000000000c0020192031b566963746f72696120456d62616e6b6d656e742047617264656e73e2031f6f70656e7374726565746d61703a76656e75653a7761792f34323534303939",
      source: "geoapify",
    },
    // South Bank Walk
    "stop-2:p": { kind: "unverified", reason: "no-match" },
    // Pub Lunch around Covent Garden
    "stop-3:p": {
      kind: "verified",
      by: "area",
      lat: 51.5128,
      lng: -0.1226,
      placesAround: 20,
      source: "geoapify",
    },
    // Soho Streets
    "stop-4:p": { kind: "unverified", reason: "no-match" },
    // Pasta near Seven Dials
    "stop-5:p": {
      kind: "verified",
      by: "area",
      lat: 51.5137,
      lng: -0.1273,
      placesAround: 20,
      source: "geoapify",
    },
    // Beer along Monmouth Street
    "stop-6:p": {
      kind: "verified",
      by: "area",
      lat: 51.5143,
      lng: -0.1263,
      placesAround: 20,
      source: "geoapify",
    },
    // Coffee on Shorts Gardens
    "stop-0:a1": {
      kind: "verified",
      by: "area",
      lat: 51.5143,
      lng: -0.1243,
      placesAround: 20,
      source: "geoapify",
    },
    // Coffee around Covent Garden Piazza
    "stop-0:a2": {
      kind: "verified",
      by: "area",
      lat: 51.5117,
      lng: -0.1226,
      placesAround: 20,
      source: "geoapify",
    },
    // St Martin-in-the-Fields
    "stop-1:a1": {
      kind: "verified",
      by: "name",
      lat: 51.508829,
      lng: -0.126801,
      providerId:
        "51f2cf0ce2033bc0bf59d120054f21c14940f00102f90156f8d40100000000c002019203175374204d617274696e2d696e2d7468652d4669656c6473e203206f70656e7374726565746d61703a76656e75653a7761792f3330373334343232",
      source: "geoapify",
    },
    // Trafalgar Square
    "stop-1:a2": {
      kind: "verified",
      by: "name",
      lat: 51.508029,
      lng: -0.128019,
      providerId:
        "51bc202235ed62c0bf59b535221807c14940c0020492031054726166616c67617220537175617265e203256f70656e7374726565746d61703a7374726565743a706f6c796c696e653a34313839393336",
      source: "geoapify",
    },
    // Victoria Embankment
    "stop-2:a1": {
      kind: "verified",
      by: "name",
      lat: 51.5084466,
      lng: -0.1207703,
      providerId:
        "51f0fed368cdeabebf59966137c714c14940f00102f90184ab582e00000000c00204920313566963746f72696120456d62616e6b6d656e74",
      source: "geoapify",
    },
    // Southbank Centre Riverside
    "stop-2:a2": { kind: "unverified", reason: "no-match" },
    // Lunch on Neal's Yard
    "stop-3:a1": {
      kind: "verified",
      by: "area",
      lat: 51.5143,
      lng: -0.1263,
      placesAround: 20,
      source: "geoapify",
    },
    // Pub Lunch around Seven Dials
    "stop-3:a2": {
      kind: "verified",
      by: "area",
      lat: 51.5137,
      lng: -0.1273,
      placesAround: 20,
      source: "geoapify",
    },
    // Soho Square
    "stop-4:a1": { kind: "unverified", reason: "no-match" },
    // Old Compton Street
    "stop-4:a2": {
      kind: "verified",
      by: "name",
      lat: 51.5138601,
      lng: -0.1295465,
      providerId:
        "5180d767cefa94c0bf59121cf22ac6c14940f00102f9015f173e5800000000c002049203124f6c6420436f6d70746f6e20537472656574",
      source: "geoapify",
    },
    // Dinner around Neal's Yard
    "stop-5:a1": {
      kind: "verified",
      by: "area",
      lat: 51.5143,
      lng: -0.1263,
      placesAround: 20,
      source: "geoapify",
    },
    // Dinner on Upper St Martin's Lane
    "stop-5:a2": {
      kind: "verified",
      by: "area",
      lat: 51.513,
      lng: -0.1275,
      placesAround: 20,
      source: "geoapify",
    },
    // Wine on Earlham Street
    "stop-6:a1": {
      kind: "verified",
      by: "area",
      lat: 51.5142,
      lng: -0.1275,
      placesAround: 20,
      source: "geoapify",
    },
    // Drinks around Leicester Square
    "stop-6:a2": {
      kind: "verified",
      by: "area",
      lat: 51.5103,
      lng: -0.1282,
      placesAround: 20,
      source: "geoapify",
    },
  },
};

/**
 * A city's Christmas day's place checks, by its city. Every city's Christmas season has them
 * (`checks.test.ts`); a city without is a file out of step, said at once.
 */
export function christmasChecksOf(city: string): Readonly<Record<string, PlaceCheck>> {
  const checks = CHRISTMAS_PLACE_CHECKS[city];
  if (checks === undefined) throw new Error(`The Christmas day in ${city} has no place checks`);
  return checks;
}
