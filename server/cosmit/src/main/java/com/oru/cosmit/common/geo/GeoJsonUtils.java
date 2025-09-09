package com.oru.cosmit.common.geo;

import org.locationtech.jts.geom.Geometry;
import org.locationtech.jts.io.ParseException;
import org.locationtech.jts.io.WKTReader;
import org.locationtech.jts.io.WKTWriter;
import org.springframework.stereotype.Component;

@Component
public final class GeoJsonUtils {
    
    private static final WKTReader wktReader = new WKTReader();
    private static final WKTWriter wktWriter = new WKTWriter();
    
    private GeoJsonUtils(){}

    /**
     * WKT(Well-Known Text) 문자열을 JTS Geometry 객체로 변환합니다.
     * 
     * @param wktString WKT 형식의 지리 정보 문자열 (예: "LINESTRING (126.961375 35.968716, ...)")
     * @param srid 공간 참조 시스템 ID (예: 4326 for WGS84)
     * @return JTS Geometry 객체
     * @throws IllegalArgumentException WKT 파싱 중 오류 발생 시
     */
    public static Geometry fromWKT(String wktString, int srid) {
        try {
            Geometry geometry = wktReader.read(wktString);
            geometry.setSRID(srid);
            return geometry;
        } catch (ParseException e) {
            throw new IllegalArgumentException("WKT 문자열 파싱에 실패했습니다: " + wktString, e);
        }
    }

    /**
     * WKT 문자열을 JTS Geometry 객체로 변환합니다. (SRID 4326 기본값)
     * 
     * @param wktString WKT 형식의 지리 정보 문자열
     * @return JTS Geometry 객체
     */
    public static Geometry fromWKT(String wktString) {
        return fromWKT(wktString, 4326);
    }

    /**
     * JTS Geometry 객체를 WKT(Well-Known Text) 문자열로 변환합니다.
     * 
     * @param geometry JTS Geometry 객체
     * @return WKT 형식의 문자열
     */
    public static String toWKT(Geometry geometry) {
        if (geometry == null) {
            return null;
        }
        return wktWriter.write(geometry);
    }

    public static Geometry fromGeoJson(String geojson, int srid) {
        // 현재는 WKT 형식을 사용하므로, WKT로 처리
        return fromWKT(geojson, srid);
    }

    public static String toGeoJson(Geometry geometry) {
        // 현재는 WKT 형식으로 반환
        return toWKT(geometry);
    }
}
