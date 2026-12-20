# Arquitectura · Tarea 3 — Ejercicios para pasar a mano alzada

Los 16 ejercicios con su procedimiento. **Pásalos a mano en papel** (la guía lo exige) y toma fotos nítidas.

---

## Tema 2 · Conversiones (8 ejercicios)

### Binario → hexadecimal (agrupar de derecha a izquierda en bloques de 4 bits)

**1. 101101011₂**

```
101101011 → 0001 | 0110 | 1011 → 1 | 6 | B → 16B₁₆
```
(El primer bloque se completa con ceros a la izquierda hasta llegar a 4.)

**2. 111100001₂**

```
111100001 → 0001 | 1110 | 0001 → 1 | E | 1 → 1E1₁₆
```

**3. 1010101010₂**

```
1010101010 → 0010 | 1010 | 1010 → 2 | A | A → 2AA₁₆
```

**4. 110110111₂**

```
110110111 → 0001 | 1011 | 0111 → 1 | B | 7 → 1B7₁₆
```

### Hexadecimal → binario (cada dígito se reemplaza por 4 bits)

**5. 3F₁₆**

```
3 → 0011   F → 1111   → 00111111₂ = 111111₂
```

**6. A7₁₆**

```
A → 1010   7 → 0111   → 10100111₂
```

**7. 1C9₁₆**

```
1 → 0001   C → 1100   9 → 1001   → 000111001001₂ = 111001001₂
```

**8. D2₁₆**

```
D → 1101   2 → 0010   → 11010010₂
```

---

## Tema 3 · Aritmética (8 ejercicios)

### Sumas binarias (8 bits, con acarreos)

**1. 10110101₂ + 00110011₂**

```
  1 0 1 1 0 1 0 1
+ 0 0 1 1 0 0 1 1
------------------
1 1 1 0 1 0 0 0
```
Resultado: **11101000₂** = 232₁₀ (181 + 51)

**2. 01011010₂ + 00110101₂**

```
  0 1 0 1 1 0 1 0
+ 0 0 1 1 0 1 0 1
------------------
1 0 0 0 1 1 1 1
```
Resultado: **10001111₂** = 143₁₀ (90 + 53)

### Restas binarias (8 bits, con préstamos)

**3. 11010110₂ − 01101100₂**

```
  1 1 0 1 0 1 1 0
− 0 1 1 0 1 1 0 0
------------------
0 1 1 0 1 0 1 0
```
Resultado: **01101010₂** = 106₁₀ (214 − 108)

**4. 10010110₂ − 00110011₂**

```
  1 0 0 1 0 1 1 0
− 0 0 1 1 0 0 1 1
------------------
0 1 1 0 0 0 1 1
```
Resultado: **01100011₂** = 99₁₀ (150 − 51)

### Sumas hexadecimales (00 a FF)

**5. 3A₁₆ + 27₁₆**

```
  3 A
+ 2 7
-----
  A + 7 = 10 + 7 = 17 = 1 y llevo 1
  3 + 2 + 1 = 6
```
Resultado: **61₁₆** = 97₁₀

**6. 1F₁₆ + B4₁₆**

```
  1 F
+ B 4
-----
  F + 4 = 15 + 4 = 19 = 3 y llevo 1
  1 + B + 1 = 1 + 11 + 1 = 13 = D
```
Resultado: **D3₁₆** = 211₁₀

### Restas hexadecimales (00 a FF)

**7. 9C₁₆ − 4E₁₆**

```
  9 C
− 4 E
-----
  C − E no se puede: pido 16 → 12 + 16 = 28; 28 − 14 = 14 = E
  9 − 1 = 8; 8 − 4 = 4
```
Resultado: **4E₁₆** = 78₁₀

**8. A7₁₆ − 5B₁₆**

```
  A 7
− 5 B
-----
  7 − B no se puede: 7 + 16 = 23; 23 − 11 = 12 = C
  A − 1 = 9; 9 − 5 = 4
```
Resultado: **4C₁₆** = 76₁₀

---

## Tabla de equivalencias (para el Tema 1)

| Hex | Dec | Binario |
|-----|-----|---------|
| 0 | 0 | 0000 |
| 1 | 1 | 0001 |
| 2 | 2 | 0010 |
| 3 | 3 | 0011 |
| 4 | 4 | 0100 |
| 5 | 5 | 0101 |
| 6 | 6 | 0110 |
| 7 | 7 | 0111 |
| 8 | 8 | 1000 |
| 9 | 9 | 1001 |
| A | 10 | 1010 |
| B | 11 | 1011 |
| C | 12 | 1100 |
| D | 13 | 1101 |
| E | 14 | 1110 |
| F | 15 | 1111 |

Regla: **1 dígito hexadecimal = 4 bits = un nibble**.
