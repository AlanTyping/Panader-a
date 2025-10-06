const products = [
  {
    id: 1,
    name: 'Pan de Masa Madre',
    description: 'Pan de masa madre de larga fermentación, con una corteza crujiente y un interior suave y alveolado. Perfecto para tostadas y sándwiches.',
    price: '3,50 €',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCJ5sOphIb02JI-kdYrNWe-EevO9UA_3pRaOuQGuafmoGs-3p2TwOqiC6gs-oH1HIdcYEKwD6cFgMqYxfNm14W7jMFhKWsNYAWc10sMP6cokcOMvL1DgubDfsqG8SNlMICC5VW7pKG4MwqomHtzcr9xlZCTPsKLcGBDIQ2FLjO586I4km1KmL5us1WnOC4NdEJPLIPV40VEuvqLJcC1e5PbzPHBs2YS6LTwIQhyTSGH302JZotA2Az_h-iT-bUTcsZ4Glog65SmxpA',
  },
  {
    id: 2,
    name: 'Croissant',
    description: 'Croissant de mantequilla hojaldrado, ligero y aireado. Elaborado con mantequilla de alta calidad para un sabor inigualable.',
    price: '1,80 €',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDaAf_4Q97nWhtadWeB1L2OytQuuveJUWdHUAT2UUQ1DwRGIdoeKVmPuoM_PlS3AscKad--fkhbjEMXXYw7VrbT4S1Z5YINwcYB7Oi1rP-yWo3H10MYtN476VuGi0oXx94chD22IU8h8A8pRuf0_zodmmfi3xZejI4JK_RulBnYWGPIYCCgCzc1rqZlNm0Z2HfxgX7L_2Oo2eOn9XCayvJ0jc7dxe4xkHHgBXrC76t1lzKQTafJbpMNmsvMVojLXaj7XRajCDtrMy0',
  },
  {
    id: 3,
    name: 'Ensaimada',
    description: 'Dulce tradicional de Mallorca, con una masa hojaldrada y azucarada en forma de espiral. Ideal para el desayuno o la merienda.',
    price: '2,20 €',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC1T0vn5PHHkSPT196pxahSLoEMWj5vVhDTMXq_MC9kAeFUNsbnZgcxxogt60hAfRfOiMrAM-gstTvNYLrdWSNyxvyt5-_CMiUv9WUQovdnUUmrcfSHCyZx-FCPYqbC2YYK-_njFsxQrR1QPK4HbVgSb8sx_05y1k46ruXG_r6yh-Eem8bwbCrwz2kMkiTqhh-WUC91EdbOf86KiYR4fmo7ZCQw0hXuh10PhHigM1QB0gJCYwMlBGmuqzYtZS1AXllBiz8R1NrnIKc',
  },
  {
    id: 4,
    name: 'Magdalenas (ud.)',
    description: 'Magdalenas caseras, esponjosas y con un ligero sabor a limón. Perfectas para mojar en leche o café.',
    price: '1,20 €',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAA_S9ao__2QWI3rbcIjCoyqiKGev2l4FLal5As900GmniHNZtmyT_Oam86dURroiKpB5hOyJ3VoTzHZSJFzqC-rIq58BXf-sVfG8OBvdwgdPutEv-NwS3d8SM7j2eeW5M4k4KxbiyjG6LNQbckHEyL8wq3XK5JvfxEnha5U2qqNjEEzc2JroPeVJ-2-OjX7KJJqOfZDVbbPjb1jhPTfL4rFkbM-j2lC_o2zDCHgNdtuOLSYHOeRtvNaSXxt6xFOLppCw66b28Tpvo',
  },
  {
    id: 5,
    name: 'Empanadas',
    description: 'Empanadas de hojaldre rellenas de atún, carne o verduras. Una opción salada y sabrosa para cualquier momento del día.',
    price: '2,50 €',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAXFjm-JsBM2MFCFy-dQP-U7yMxQS2q2p6ekV0lg5Ma6qgjiLGZrw6oGZto9sls-sjJNUL63fmT633X5BIaa1-uUibIDB2BcjPKESUOyaAXfyjLH1N5QUeEfW5qd58lQ8rB4iEmu6WSF4kCXOq8BAUiUOlSqWGW33yRLw__B8RuObMV3z1iypab0_kI4c1SUMaqPBdDyLXl56D3KxadbictRzDScC7A8GDe3RzqvH3w2eBCXByqVcYLgjilLNKKD-9iD-Wj0ncJq_I',
  },
  {
    id: 6,
    name: 'Tartas (porción)',
    description: 'Porciones individuales de nuestras tartas caseras. Pregunta por los sabores del día: tarta de queso, de chocolate, de manzana...',
    price: '4,00 €',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBiKnzACoggAsXzvp87DWieWygVU_TJvzO3N6zmkcyZvytShGK6eo_3Xxl7M-UvpAuMCo36yjxP55nIxqDTIBCOeqPeKgB-Hjqw2Zc0w4Rmk50bc2fOPsfdfntrDhfnd2WMwPCUsVUeYpFDLSgWavYqO6uam4uao7Y7Po25rrnHoojEDUs-GB59uusw0iMXfd6wqDby0h_d7F-fXJkx82Arh0IDSrNQtWiaIoHL1Xz2l4BEgOCETDI35wzp_ifY43KCtVNBKIVDVEE',
  },
];
