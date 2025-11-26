import React from 'react';

const VideoCard = (props) => {
  const { info } = props;
  const { statistics, snippet } = info;
  const { channelTitle, title, thumbnails } = snippet;
  const { viewCount } = statistics;
  return (
    <div className='p-2 m-2 w-72 shadow-lg'>
        <img className=' rounded-lg' src={thumbnails.medium.url} alt="video thumbnail" />
        <h3 className='font-bold py-2'>{title}</h3>
        <p className='text-gray-600 text-sm'>{channelTitle}</p>
        <p className='text-gray-600 text-sm'>{viewCount} views</p>
    </div>
  )
}

export default VideoCard