# Case Study - Senior Software Engineer
Imagine we received the following message from our Product Owner: “Hey everyone, we need a new component that allows our users to find exciting content from the world of Red Bull. We want to give users the ability to search for Stories and Videos for now. Our backend team provided us already with an endpoint that can be used to fetch the required data. The component should support full text search as well as filtering for content types.”

## Design Specification
### Preview
![image Medium](https://github.com/user-attachments/assets/c935460b-015b-4cd6-8bb1-8a73ba1fa6f6)

### Figma Specs
https://www.figma.com/design/tOqaYOiBrAXzaYUMGoaYkr/Engineering-Challenge?node-id=1-21210&t=XPsvPOSUEaecZo8f-0

## API Documentation
### Endpoint
```
https://api-staging.redbull.com/v1/graphql/rrn:gql-queries:4c761782-8984-5de2-a693-d0ce794ccaa4?contentTypes=["stories","videos"]&apiKey=9o0GqMzztUR0DVCDTuGC6cByXkFklDiG
```

### Supported query parameters
| Name | Description | Example |
| ---- | ----------- | ------- | 
| searchText | Full text search term  | "max verstappen" |
| contentTypes | An array of content types to be loaded | ["videos","stories"] |
| imageWidth | Width of the main image | 300 |
| imageHeight | Height of the main image | 150 |

### Authentication
The API endpoint is secured with an API Key you need to pass as a query parameter
```
apiKey=9o0GqMzztUR0DVCDTuGC6cByXkFklDiG
```
