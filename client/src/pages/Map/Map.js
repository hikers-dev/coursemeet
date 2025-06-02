import styled from 'styled-components';
import MapView from '../../components/Map/MapView';

export default function Map() {
    return (
        <Container>
            <MapView />
        </Container>
    );
}

const Container = styled.View`
    flex: 1;
`;