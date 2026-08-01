import { useState } from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';

import ProductCard from './ProductCard';

// Cada objeto representa un producto. El id es único y será la key de FlatList.
const productosIniciales = [
  { id: '1', nombre: 'Audífonos Bluetooth', precio: '$89.900', imagen: 'https://picsum.photos/seed/audifonos/600/400', likes: 0 },
  { id: '2', nombre: 'Teclado mecánico', precio: '$159.900', imagen: 'https://picsum.photos/seed/teclado/600/400', likes: 0 },
  { id: '3', nombre: 'Mouse inalámbrico', precio: '$64.900', imagen: 'https://picsum.photos/seed/mouse/600/400', likes: 0 },
  { id: '4', nombre: 'Monitor 24 pulgadas', precio: '$549.900', imagen: 'https://picsum.photos/seed/monitor/600/400', likes: 0 },
  { id: '5', nombre: 'Base para portátil', precio: '$79.900', imagen: 'https://picsum.photos/seed/base/600/400', likes: 0 },
  { id: '6', nombre: 'Cámara web HD', precio: '$119.900', imagen: 'https://picsum.photos/seed/camara/600/400', likes: 0 },
  { id: '7', nombre: 'Parlante portátil', precio: '$99.900', imagen: 'https://picsum.photos/seed/parlante/600/400', likes: 0 },
  { id: '8', nombre: 'Memoria USB 64 GB', precio: '$39.900', imagen: 'https://picsum.photos/seed/memoria/600/400', likes: 0 },
];

export default function ProductList() {
  // El estado guarda la lista y el contador de likes de cada producto.
  const [productos, setProductos] = useState(productosIniciales);

  function aumentarLike(id) {
    // Se crea una nueva lista: solo cambia el producto cuyo id recibió el clic.
    setProductos((productosAnteriores) =>
      productosAnteriores.map((producto) =>
        producto.id === id ? { ...producto, likes: producto.likes + 1 } : producto
      )
    );
  }

  return (
    <View style={styles.contenedor}>
      <Text style={styles.titulo}>Catálogo de productos</Text>
      <Text style={styles.subtitulo}>Toca “Me gusta” en el producto que prefieras.</Text>

      {/* FlatList recibe el arreglo y renderiza una ProductCard por cada item. */}
      <FlatList
        data={productos}
        renderItem={({ item }) => <ProductCard producto={item} onLike={() => aumentarLike(item.id)} />}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.lista}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  contenedor: {
    flex: 1,
    backgroundColor: '#F4F7FB',
    paddingTop: 60,
    paddingHorizontal: 16,
  },
  titulo: {
    color: '#163D73',
    fontSize: 26,
    fontWeight: 'bold',
  },
  subtitulo: {
    color: '#52616B',
    fontSize: 15,
    marginTop: 4,
  },
  lista: {
    paddingTop: 16,
    paddingBottom: 100,
  },
});
