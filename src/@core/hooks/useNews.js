
import { useQuery } from "@tanstack/react-query";
import { getNews } from "../services/newsService";

const PAGE_SIZE = 100;

const getAllNews = async () => {
  const firstResponse = await getNews(1, PAGE_SIZE);
  const firstData = firstResponse.data;

  const allNews = [...(firstData?.news ?? [])];
  const totalCount = firstData?.totalCount;

  if (typeof totalCount === "number") {
    const totalPages = Math.ceil(totalCount / PAGE_SIZE);

    if (totalPages > 1) {
      const requests = Array.from(
        { length: totalPages - 1 },
        (_, index) => getNews(index + 2, PAGE_SIZE)
      );

      const responses = await Promise.all(requests);

      responses.forEach((response) => {
        allNews.push(...(response.data?.news ?? []));
      });
    }
  } else {
    let pageNumber = 2;
    let lastPageCount = PAGE_SIZE;

    while (lastPageCount === PAGE_SIZE) {
      const response = await getNews(pageNumber, PAGE_SIZE);
      const pageNews = response.data?.news ?? [];

      allNews.push(...pageNews);
      lastPageCount = pageNews.length;
      pageNumber++;
    }
  }

  return {
    ...firstData,
    news: allNews,
  };
};

const useNews = (fetchAll = false) => {
  return useQuery({
    queryKey: fetchAll ? ["news", "all"] : ["news"],
    queryFn: fetchAll
      ? getAllNews
      : () => getNews(1, 10),
    select: (response) => response.data ?? response,
  });
};

export default useNews;
