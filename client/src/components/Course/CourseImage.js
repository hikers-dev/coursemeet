import styled from 'styled-components/native';

export default function CourseImage() {
  return <Image> {MakeImage()} </Image>;
}
const Image = styled.Image`
  border-width: 1px;
  border-color: 'black';
  width: 100%;
  height: 100px;
`;

function MakeImage() {
  console.log('make image for course');
}
