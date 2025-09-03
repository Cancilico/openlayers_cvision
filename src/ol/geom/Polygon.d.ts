import Geometry from './Geometry';

/**
 * OpenLayers Polygon geometry class
 */
declare class Polygon extends Geometry {
  constructor(coordinates: number[][][] | number[][]);
  
  /**
   * Get the coordinates of the polygon
   */
  getCoordinates(): number[][][];
  
  /**
   * Set the coordinates of the polygon
   */
  setCoordinates(coordinates: number[][][]): void;
  
  /**
   * Get the linear rings of the polygon
   */
  getLinearRings(): any[];
  
  /**
   * Get the area of the polygon
   */
  getArea(): number;
  
  /**
   * Get the interior point of the polygon
   */
  getInteriorPoint(): any;
}

export default Polygon;