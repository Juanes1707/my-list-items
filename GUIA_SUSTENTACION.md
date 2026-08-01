# Guía corta de sustentación — Taller 2

## Archivos de la solución

- `app/(tabs)/index.tsx`: muestra el catálogo.
- `components/ProductList.js`: contiene los 8 datos, el estado y `FlatList`.
- `components/ProductCard.js`: dibuja una tarjeta reutilizable.

No se usan librerías nuevas, peticiones a una API, `useEffect`, navegación adicional ni código asíncrono. Las URL de las imágenes son datos fijos que `Image` muestra directamente.

## Flujo del programa

1. Al abrir la app, `HomeScreen` muestra `ProductList`.
2. `productosIniciales` tiene los 8 productos. Cada uno posee un `id` único, nombre, precio, imagen y `likes: 0`.
3. `useState(productosIniciales)` guarda esos datos como estado en `productos`.
4. `FlatList` recorre el arreglo `productos`. Por cada `item`, `renderItem` crea una `ProductCard`.
5. A cada tarjeta se le envían dos props: `producto` (sus datos) y `onLike` (la función que aumenta su contador).
6. Al tocar `Pressable`, `ProductCard` llama a `onLike()`.
7. `aumentarLike(item.id)` actualiza solo el producto con ese `id`. React vuelve a renderizar la lista y se ve el nuevo número.

## Qué debes poder explicar

**¿Por qué hay dos componentes?** `ProductList` administra la lista y el estado; `ProductCard` solo presenta un producto. Por eso la tarjeta se reutiliza ocho veces sin copiar su estructura.

**¿Qué hace `FlatList`?** Recibe un arreglo mediante `data` y genera cada elemento usando `renderItem`. También permite el scroll vertical de manera eficiente.

**¿Para qué sirve `keyExtractor`?** Devuelve `item.id`, una identidad única y estable para cada producto. No se usa el índice del arreglo como key.

**¿Por qué el estado está en `ProductList`?** Allí está la lista completa, así que puede guardar un contador independiente para cada producto y enviar el valor correcto a cada tarjeta.

**¿Qué hace `map` al dar like?** Crea una lista nueva. Conserva los productos que no se tocaron y, cuando el `id` coincide, crea una copia de ese producto con `likes + 1`.

**¿Qué hace `? :`?** Es una condición corta: si el `id` coincide, devuelve el producto actualizado; si no coincide, devuelve el mismo producto sin cambios.

**¿Por qué `onLike={() => aumentarLike(item.id)}`?** Envía una función a la tarjeta, pero no la ejecuta todavía. `Pressable` la ejecuta solo cuando el usuario toca el botón; en ese momento se usa el `id` del producto correcto.

**¿Por qué `setProductos` recibe una función?** Esa función recibe el estado anterior real. Así el cálculo del nuevo like siempre parte del valor más reciente, incluso si se pulsa varias veces rápido.

**¿Qué significa `...producto`?** Copia los datos existentes del producto (nombre, precio, imagen e id) para cambiar únicamente la propiedad `likes`.

## Guion para el video de 30 segundos

1. Abre la aplicación y di: “Este es un catálogo de ocho productos renderizado con `FlatList`”.
2. Haz scroll hasta mostrar productos que inicialmente no caben en la pantalla.
3. Pulsa dos o tres veces “Me gusta” en un producto y muestra que su contador aumenta.
4. Pulsa “Me gusta” en otro producto y muestra que el primer contador conserva su valor: los likes son independientes.
5. Muestra brevemente `keyExtractor={(item) => item.id}` y comenta que evita usar índices como key.

## Para ejecutarla

Desde la carpeta `my-list-items`, ejecuta:

```bash
npm start
```

Luego abre el proyecto en Expo Go o en el emulador indicado por Expo.

Antes de grabar, verifica la conexión a internet: las imágenes son URL fijas y `Image` las carga desde la web.
