import React, { useEffect, useState } from 'react';
import NewsItem from './NewsItem';
import Spinner from './Spinner';
import PropTypes from 'prop-types';

const News = (props) => {
    const [articles, setArticles] = useState([]);
    const [totalResults, setTotalResults] = useState(0);
    const [loading, setLoading] = useState(true);
    const [page, setPage] = useState(1);

    const capitalizeFirstLetter = (string) => {
        return string.charAt(0).toUpperCase() + string.slice(1);
    }

    const updateNews = async (pageNumber) => {
        props.setProgress(10);
        const url = `https://newsapi.org/v2/top-headlines?country=${props.country}&category=${props.category}&apiKey=${props.apiKey}&page=${pageNumber}&pageSize=${props.pageSize}`;
        setLoading(true);
        let data = await fetch(url);
        props.setProgress(30);
        let parsedData = await data.json();
        props.setProgress(70);

        setArticles(Array.isArray(parsedData.articles) ? parsedData.articles : []);
        setTotalResults(parsedData.totalResults || 0);
        setLoading(false);
        props.setProgress(100);
    }

    useEffect(() => {
        document.title = `${capitalizeFirstLetter(props.category)} - NewsMonkey`;
        setPage(1);
        updateNews(1);
        // eslint-disable-next-line
    }, [props.category]);

    const handlePrevClick = () => {
        const prevPage = page - 1;
        setPage(prevPage);
        updateNews(prevPage);
    }

    const handleNextClick = () => {
        const nextPage = page + 1;
        setPage(nextPage);
        updateNews(nextPage);
    }

    const totalPages = Math.ceil(totalResults / props.pageSize);

    return (
        <>
            <h1 className="text-center" style={{ margin: '35px 0px', marginTop: '90px' }}>
                NewsMonkey - Top {capitalizeFirstLetter(props.category)} Headlines
            </h1>

            {loading && <Spinner />}

            <div className="container">
                <div className="row">
                    {articles && articles.map((element) => (
                        <div className="col-md-4" key={element.url}>
                            <NewsItem
                                title={element.title || ""}
                                description={element.description || ""}
                                imageUrl={element.urlToImage}
                                newsUrl={element.url}
                                author={element.author}
                                date={element.publishedAt}
                                source={element.source?.name}
                            />
                        </div>
                    ))}
                </div>

                {/* Pagination buttons */}
                <div className="d-flex justify-content-between my-4">
                    <button
                        disabled={page <= 1}
                        className="btn btn-dark"
                        onClick={handlePrevClick}
                    >
                        &larr; Previous
                    </button>

                    <button
                        disabled={page >= totalPages}
                        className="btn btn-dark"
                        onClick={handleNextClick}
                    >
                        Next &rarr;
                    </button>
                </div>
            </div>
        </>
    );
}

News.defaultProps = {
    country: 'us',
    pageSize: 8,
    category: 'general',
}

News.propTypes = {
    country: PropTypes.string,
    pageSize: PropTypes.number,
    category: PropTypes.string,
    apiKey: PropTypes.string.isRequired,
    setProgress: PropTypes.func.isRequired
}

export default News;
