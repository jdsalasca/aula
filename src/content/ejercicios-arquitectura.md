# Arquitectura · Tarea 3 — Ejercicios para pasar a mano alzada

Los 16 ejercicios con su **procedimiento completo**, listo para copiar al papel. La guía pide el procedimiento completo y fotografías nítidas: en las de conversión se debe ver la agrupación y las equivalencias; en las de suma y resta, los **acarreos** (carries) y **préstamos** (borrows).

---

## Tema 2 · Conversiones (8 ejercicios)

### Binario → hexadecimal (agrupar de derecha a izquierda en bloques de 4 bits)

#### 1. 101101011₂

1. Agrupo los bits de derecha a izquierda en bloques de 4: 1 | 0110 | 1011. El primer bloque queda corto.
2. Completo el primer bloque con ceros a la izquierda: 0001 | 0110 | 1011.
3. Cambio cada bloque por su dígito hexadecimal: 0001 = 1, 0110 = 6, 1011 = B.
4. Resultado: 16B₁₆.

#### 2. 111100001₂

1. Agrupo los bits de derecha a izquierda en bloques de 4: 1 | 1110 | 0001. El primer bloque queda corto.
2. Completo el primer bloque con ceros a la izquierda: 0001 | 1110 | 0001.
3. Cambio cada bloque por su dígito hexadecimal: 0001 = 1, 1110 = E, 0001 = 1.
4. Resultado: 1E1₁₆.

#### 3. 1010101010₂

1. Agrupo los bits de derecha a izquierda en bloques de 4: 10 | 1010 | 1010. El primer bloque queda corto.
2. Completo el primer bloque con ceros a la izquierda: 0010 | 1010 | 1010.
3. Cambio cada bloque por su dígito hexadecimal: 0010 = 2, 1010 = A, 1010 = A.
4. Resultado: 2AA₁₆.

#### 4. 110110111₂

1. Agrupo los bits de derecha a izquierda en bloques de 4: 1 | 1011 | 0111. El primer bloque queda corto.
2. Completo el primer bloque con ceros a la izquierda: 0001 | 1011 | 0111.
3. Cambio cada bloque por su dígito hexadecimal: 0001 = 1, 1011 = B, 0111 = 7.
4. Resultado: 1B7₁₆.

### Hexadecimal → binario (cada dígito se reemplaza por su bloque de 4 bits)

#### 5. 3F₁₆

1. Reemplazo cada dígito hexadecimal por su bloque de 4 bits: 3 → 0011, F → 1111.
2. Uno los bloques: 0011 1111₂. Quito los ceros iniciales → 111111₂.
3. Resultado: 111111₂.

#### 6. A7₁₆

1. Reemplazo cada dígito hexadecimal por su bloque de 4 bits: A → 1010, 7 → 0111.
2. Uno los bloques: 1010 0111₂. Quito los ceros iniciales → 10100111₂.
3. Resultado: 10100111₂.

#### 7. 1C9₁₆

1. Reemplazo cada dígito hexadecimal por su bloque de 4 bits: 1 → 0001, C → 1100, 9 → 1001.
2. Uno los bloques: 0001 1100 1001₂. Quito los ceros iniciales → 111001001₂.
3. Resultado: 111001001₂.

#### 8. D2₁₆

1. Reemplazo cada dígito hexadecimal por su bloque de 4 bits: D → 1101, 2 → 0010.
2. Uno los bloques: 1101 0010₂. Quito los ceros iniciales → 11010010₂.
3. Resultado: 11010010₂.

---

## Tema 3 · Aritmética (8 ejercicios) — con acarreos y préstamos

### Sumas y restas binarias (8 bits)

#### 9. 10110101₂ + 00110011₂ (suma binaria)

```
  1 0 1 1 0 1 0 1
+ 0 0 1 1 0 0 1 1
-----------------
  1 1 1 0 1 0 0 0
```

1. Columna 1: 1 + 1 = 2 → escribo 0 y llevo 1.
2. Columna 2: 0 + 1 + 1 (lo que llevaba) = 2 → escribo 0 y llevo 1.
3. Columna 3: 1 + 0 + 1 (lo que llevaba) = 2 → escribo 0 y llevo 1.
4. Columna 4: 0 + 0 + 1 (lo que llevaba) = 1 → escribo 1 y llevo 0.
5. Columna 5: 1 + 1 = 2 → escribo 0 y llevo 1.
6. Columna 6: 1 + 1 + 1 (lo que llevaba) = 3 → escribo 1 y llevo 1.
7. Columna 7: 0 + 0 + 1 (lo que llevaba) = 1 → escribo 1 y llevo 0.
8. Columna 8: 1 + 0 = 1 → escribo 1 y llevo 0.
9. Comprobación: 181 + 51 = 232₁₀; en binario queda 10110101₂ + 00110011₂ = 11101000₂.

#### 10. 01011010₂ + 00110101₂ (suma binaria)

```
  0 1 0 1 1 0 1 0
+ 0 0 1 1 0 1 0 1
-----------------
  1 0 0 0 1 1 1 1
```

1. Columna 1: 0 + 1 = 1 → escribo 1 y llevo 0.
2. Columna 2: 1 + 0 = 1 → escribo 1 y llevo 0.
3. Columna 3: 0 + 1 = 1 → escribo 1 y llevo 0.
4. Columna 4: 1 + 0 = 1 → escribo 1 y llevo 0.
5. Columna 5: 1 + 1 = 2 → escribo 0 y llevo 1.
6. Columna 6: 0 + 1 + 1 (lo que llevaba) = 2 → escribo 0 y llevo 1.
7. Columna 7: 1 + 0 + 1 (lo que llevaba) = 2 → escribo 0 y llevo 1.
8. Columna 8: 0 + 0 + 1 (lo que llevaba) = 1 → escribo 1 y llevo 0.
9. Comprobación: 90 + 53 = 143₁₀; en binario queda 01011010₂ + 00110101₂ = 10001111₂.

#### 11. 11010110₂ − 01101100₂ (resta binaria)

```
  1 1 0 1 0 1 1 0
- 0 1 1 0 1 1 0 0
-----------------
  0 1 1 0 1 0 1 0
```

1. Columna 1: 0 − 0 = 0.
2. Columna 2: 1 − 0 = 1.
3. Columna 3: 1 − 1 = 0.
4. Columna 4: 0 − 1 no se puede; pido prestado 2 a la siguiente: 0 + 2 − 1 = 1 = 1.
5. Columna 5: 1 − 1 (lo que debo de la anterior) − 0 = 0.
6. Columna 6: 0 − 1 no se puede; pido prestado 2 a la siguiente: 0 + 2 − 1 = 1 = 1.
7. Columna 7: 1 − 1 (lo que debo) − 1 no se puede; pido prestado 2 a la siguiente: 1 + 2 − 1 − 1 = 1 = 1.
8. Columna 8: 1 − 1 (lo que debo de la anterior) − 0 = 0.
9. Comprobación: 214 - 108 = 106₁₀; en binario queda 11010110₂ - 01101100₂ = 01101010₂.

#### 12. 10010110₂ − 00110011₂ (resta binaria)

```
  1 0 0 1 0 1 1 0
- 0 0 1 1 0 0 1 1
-----------------
  0 1 1 0 0 0 1 1
```

1. Columna 1: 0 − 1 no se puede; pido prestado 2 a la siguiente: 0 + 2 − 1 = 1 = 1.
2. Columna 2: 1 − 1 (lo que debo) − 1 no se puede; pido prestado 2 a la siguiente: 1 + 2 − 1 − 1 = 1 = 1.
3. Columna 3: 1 − 1 (lo que debo de la anterior) − 0 = 0.
4. Columna 4: 0 − 0 = 0.
5. Columna 5: 1 − 1 = 0.
6. Columna 6: 0 − 1 no se puede; pido prestado 2 a la siguiente: 0 + 2 − 1 = 1 = 1.
7. Columna 7: 0 − 1 (lo que debo) − 0 no se puede; pido prestado 2 a la siguiente: 0 + 2 − 1 − 0 = 1 = 1.
8. Columna 8: 1 − 1 (lo que debo de la anterior) − 0 = 0.
9. Comprobación: 150 - 51 = 99₁₀; en binario queda 10010110₂ - 00110011₂ = 01100011₂.

### Sumas y restas hexadecimales (00 a FF)

#### 13. 3A₁₆ + 27₁₆ (suma hex)

```
  3 A
+ 2 7
-------
  6 1
```

1. Columna 1: A (10) + 7 = 17 → escribo 1 y llevo 1.
2. Columna 2: 3 + 2 + 1 (lo que llevaba) = 6 → escribo 6 y llevo 0.
3. Comprobación: 3A₁₆ = 58₁₀ y 27₁₆ = 39₁₀; 58 + 39 = 97₁₀ = 61₁₆.

#### 14. 1F₁₆ + B4₁₆ (suma hex)

```
  1 F
+ B 4
-------
  D 3
```

1. Columna 1: F (15) + 4 = 19 → escribo 3 y llevo 1.
2. Columna 2: 1 + B (11) + 1 (lo que llevaba) = 13 → escribo D (13) y llevo 0.
3. Comprobación: 1F₁₆ = 31₁₀ y B4₁₆ = 180₁₀; 31 + 180 = 211₁₀ = D3₁₆.

#### 15. 9C₁₆ − 4E₁₆ (resta hex)

```
  9 C
- 4 E
-------
  4 E
```

1. Columna 1: C (12) − E (14) no se puede; pido prestado 16 a la siguiente: 12 + 16 − 14 = 14 = E (14).
2. Columna 2: 9 − 1 (lo que debo de la anterior) − 4 = 4.
3. Comprobación: 9C₁₆ = 156₁₀ y 4E₁₆ = 78₁₀; 156 - 78 = 78₁₀ = 4E₁₆.

#### 16. A7₁₆ − 5B₁₆ (resta hex)

```
  A 7
- 5 B
-------
  4 C
```

1. Columna 1: 7 − B (11) no se puede; pido prestado 16 a la siguiente: 7 + 16 − 11 = 12 = C (12).
2. Columna 2: A (10) − 1 (lo que debo de la anterior) − 5 = 4.
3. Comprobación: A7₁₆ = 167₁₀ y 5B₁₆ = 91₁₀; 167 - 91 = 76₁₀ = 4C₁₆.

---

## Cómo se escribe cada cosa en el papel

- **Conversión binario → hexadecimal:** dibuja las rayas separando los bloques de 4 bits, señala la equivalencia de cada bloque (0001 = 1, etc.) y escribe el resultado con subíndice 16.
- **Conversión hexadecimal → binario:** escribe cada dígito hexadecimal con su bloque de 4 bits debajo y arma el número binario final.
- **Suma:** coloca los números alineados a la derecha, suma columna por columna desde la derecha y encima marca el acarreo que pasa a la siguiente columna.
- **Resta:** si el dígito de arriba es menor, tacha y pide prestado (2 en binario, 16 en hexadecimal); señala el préstamo en la columna siguiente.

