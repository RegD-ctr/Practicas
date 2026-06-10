
## Caso 1
def calcFuturo_valorPresente(P, i, n):
    return P * (1 + i) ** n

## Caso 2
def calcPresente_valorFuturo(F, i, n):
    return F / ((1 + i) ** n)

## Caso 3
def calcFuturo_valorA(A, i, n):
    return A * ((((1 + i) ** n) - 1) / i)

## Caso 4
def calcA_valorFuturo(F, i, n):
    return F * (i / (((1 + i) ** n) - 1))

## Caso 5
def calcPresente_valorA(A, i, n):
    return A * ((((1 + i) ** n) - 1) / (i * ((1 + i) ** n)))

## Caso 6
def calcA_valorPresente(P, i, n):
    return P * ((((1 + i) ** n) * i) / (((1 + i) ** n) - 1))

## Gradiente Aritmético (Flujo base)
def calcFlujo_Gradiente_A(g, i, n):
    return g * ((1 / i) - (n / (((1 + i) ** n) - 1)))

## Gradiente Geométrico
def calcFlujo_Gradiente_G(A1, j, i, n):
    if i != j:
        return A1 * ((((1 + j) / (1 + i)) ** n - 1) / (j - i))
    else:
        return A1 * (n / (1 + j))

## Anualidad Total (A1 +- A2)
def calcAnualidad(A1, A2, serie):
    if not serie:
        return A1
    if serie.lower() == "creciente":
        return A1 + A2
    elif serie.lower() == "decreciente":
        return A1 - A2
    else:
        return None


def evaluar_proyecto_impuestos(inversion, salvamento, n, trema, tx, A1, g, serie, mostrar_detalles=False):
    # 1. Depreciación anual en línea recta
    depreciacion = (inversion - salvamento) / n
    
    # 2. Valor Presente del Escudo Fiscal de la Depreciación
    vp_depreciacion = calcPresente_valorA(depreciacion, trema, n) * tx
    
    # 3. Valor Presente del Salvamento
    vp_salvamento = calcPresente_valorFuturo(salvamento, trema, n)
    
    # 4. Valor Presente de los Ingresos con Gradiente
    vp_a1 = calcPresente_valorA(A1, trema, n)
    a2 = calcFlujo_Gradiente_A(g, trema, n)
    vp_g = calcPresente_valorA(a2, trema, n)
    
    if serie and serie.lower() == "decreciente":
        vp_ingresos_brutos = vp_a1 - vp_g
    elif serie and serie.lower() == "creciente":
        vp_ingresos_brutos = vp_a1 + vp_g
    else:
        vp_ingresos_brutos = vp_a1
        
    # Aplicamos el impacto de los impuestos a los ingresos operativos
    vp_ingresos_netos = vp_ingresos_brutos * (1 - tx)
    
    # 5. Ecuación final del VPN
    vpn = -inversion + vp_ingresos_netos + vp_depreciacion + vp_salvamento
    
    # Impresión de desglose (solo se ejecuta si mostrar_detalles es True)
    if mostrar_detalles:
        print("\n--- DESGLOSE DE CÁLCULOS ---")
        print(f"Depreciación Anual:         ${depreciacion:,.2f}")
        print(f"VP del Escudo Fiscal:       ${vp_depreciacion:,.2f}")
        print(f"VP del Salvamento:          ${vp_salvamento:,.2f}")
        print(f"VP de la Anualidad Base:    ${vp_a1:,.2f}")
        print(f"VP del Gradiente:           ${vp_g:,.2f}")
        print(f"VP Ingresos Netos (1-tx):   ${vp_ingresos_netos:,.2f}")
        print(f"Ecuación: VPN = -{inversion} + {vp_ingresos_netos:.2f} + {vp_depreciacion:.2f} + {vp_salvamento:.2f}")
        print("----------------------------")
        
    return vpn

def calcular_tir(inversion, salvamento, n, tx, A1, g, serie, tolerancia=0.0001):
    tasa_prueba = 0.001
    # Llamamos a la función con mostrar_detalles=False por defecto para no saturar la consola
    vpn_prueba = evaluar_proyecto_impuestos(inversion, salvamento, n, tasa_prueba, tx, A1, g, serie)
    
    if vpn_prueba < 0:
        return 0.0
        
    while vpn_prueba > 0:
        tasa_prueba += tolerancia
        vpn_prueba = evaluar_proyecto_impuestos(inversion, salvamento, n, tasa_prueba, tx, A1, g, serie)
        if tasa_prueba > 1.0: 
            break
            
    return tasa_prueba

def pedir_dato(mensaje):
    entrada = input(mensaje)
    if entrada == "":
        return None
    return float(entrada)

def motor_deduccion(P, F, A, i, n, g=None, j=None, A1=None):
    if i is None or n is None:
        return "Error: La tasa de interés (i) y los periodos (n) son obligatorios."

    if F is None and P is not None and A is None:
        resultado = calcFuturo_valorPresente(P, i, n)
        return f"Deducción: Caso 1. El Valor Futuro (F) es: ${resultado:.2f}"
    elif P is None and F is not None and A is None:
        resultado = calcPresente_valorFuturo(F, i, n)
        return f"Deducción: Caso 2. El Valor Presente (P) es: ${resultado:.2f}"
    elif F is None and A is not None and P is None:
        resultado = calcFuturo_valorA(A, i, n)
        return f"Deducción: Caso 3. El Valor Futuro (F) de la serie es: ${resultado:.2f}"
    elif A is None and F is not None and P is None:
        resultado = calcA_valorFuturo(F, i, n)
        return f"Deducción: Caso 4. La Anualidad (A) requerida es: ${resultado:.2f}"
    elif P is None and A is not None and F is None:
        resultado = calcPresente_valorA(A, i, n)
        return f"Deducción: Caso 5. El Valor Presente (P) de la serie es: ${resultado:.2f}"
    elif A is None and P is not None and F is None:
        resultado = calcA_valorPresente(P, i, n)
        return f"Deducción: Caso 6. La Anualidad (A) a pagar/recibir es: ${resultado:.2f}"
    elif P is None and g is not None and A1 is not None: 
        resultado_g = calcFlujo_Gradiente_A(g, i, n)
        return f"Deducción: Flujo de Gradiente Aritmético. El valor de A2 es: ${resultado_g:.2f}"
    elif P is None and j is not None and A1 is not None:
        resultado_P = calcFlujo_Gradiente_G(A1, j, i, n)
        return f"Deducción: Flujo de Gradiente Geométrico. El Valor Presente es: ${resultado_P:.2f}"
    else:
        return "Error: Combinación de datos no válida. Revisa los valores ingresados."
    
salida = ""
while salida.lower() != "s":
    print("=== CALCULADORA DE INGENIERÍA ECONÓMICA ===")
    print("MODOS DE OPERACIÓN:")
    print("1. Calculadora Básica (Equivalencias y Gradientes)")
    print("   -> Deduce y calcula automáticamente una variable financiera (P, F, A, etc.)")
    print("      basándose en los datos que ingreses. Ideal para ejercicios rápidos.")
    print("\n2. Evaluación de Proyectos con Impuestos (VPN y TIR)")
    print("   -> Realiza un análisis completo de flujo de efectivo. Considera el escudo")
    print("      fiscal por depreciación e impuestos para determinar si una inversión es rentable.\n")
    print("1. Calculadora Básica (Equivalencias y Gradientes)")
    print("2. Evaluación de Proyectos con Impuestos (VPN y TIR)\n")
    opcion = input("Selecciona el modo de operación (1 o 2): ")

    if opcion == "1":
        print("\n--- MODO BÁSICO ---")
        print("Instrucción: Deja en blanco (presiona Enter) el valor que deseas calcular o que no aplique.\n")
    
        P = pedir_dato("Ingresa el Valor Presente (P): ")
        F = pedir_dato("Ingresa el Valor Futuro (F): ")
        A = pedir_dato("Ingresa la Anualidad/Serie Uniforme constante (A): ")
        A1 = pedir_dato("Ingresa la Anualidad base para gradientes (A1): ")
        g = pedir_dato("Ingresa el incremento del Gradiente Aritmético (g): ")
        j = pedir_dato("Ingresa la tasa de crecimiento del Gradiente Geométrico (j): ")
        i = pedir_dato("Ingresa la tasa de interés en decimal (i): ")
        n = pedir_dato("Ingresa el número de periodos (n): ")

        respuesta = motor_deduccion(P, F, A, i, n, g, j, A1)
        print("\n" + respuesta)

    elif opcion == "2":
        print("\n--- MODO EVALUACIÓN CON IMPUESTOS ---")
        print("Instrucción: Ingresa los valores correspondientes. Escribe 0 si no aplica.\n")
    
        inversion = pedir_dato("Ingresa la Inversión Inicial: ")
        A1 = pedir_dato("Ingresa los ingresos/beneficios del primer año (A1): ")
        g = pedir_dato("Ingresa el valor del Gradiente Aritmético (g): ")
        serie = input("¿El gradiente es 'creciente' o 'decreciente'?: ")
        salvamento = pedir_dato("Ingresa el Valor de Salvamento: ")
        n = pedir_dato("Ingresa la Vida Útil (n): ")
        tx = pedir_dato("Ingresa la Tasa de Impuestos en decimal (tx): ")
        trema = pedir_dato("Ingresa la TREMA en decimal: ")

    # Evaluamos con mostrar_detalles=True para ver el desglose en el VPN
        vpn_final = evaluar_proyecto_impuestos(inversion, salvamento, n, trema, tx, A1, g, serie, mostrar_detalles=True)
        tir_final = calcular_tir(inversion, salvamento, n, tx, A1, g, serie)

        print(f"\nResultados del Análisis Económico:")
        print(f"VPN (al {trema*100}%): ${vpn_final:,.2f} USD")
        print(f"TIR del proyecto:     {tir_final*100:.2f}%")

        print("\nConclusión:")
        if vpn_final >= 0 and tir_final >= trema:
            print("El proyecto ES RENTABLE.")
        else:
            print("El proyecto NO ES RENTABLE.")

    else:
        print("Opción no válida. Reinicia el programa.")

    salida = input("\nPresiona s para salir")
