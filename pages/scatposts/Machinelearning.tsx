import Paragraph from '../../src/components/Paragarph';
import Title from '../../src/components/Title';
import Line from '../../src/components/Line';
import {Imagie, ImagieBanner, ImagieCenter} from '../../src/components/Imagie';
import Cat from '../zimages/meme/cat.jpeg';
import speedagree from '../zimages/gifs/speedagrees.gif'
import laugh_tongue_patrick from "../zimages/gifs/laugh-tongue-patrick.gif"
import lebron from "../zimages/gifs/lebron-tuff.gif"
import season2_ep10 from "../zimages/gifs/season-2-episode-10.gif"
import cat_think from "../zimages/gifs/cat-think.gif"
import angry_speed from "../zimages/gifs/angry-speed.gif"
import coal_mine from "../zimages/gifs/coal-mine-mining.gif"
import brick from "../zimages/gifs/octopus-brick.gif"

function Machinelearning(){  
  return(
    <>
    <Title
    title='Machine learning and deep learning '
    date='Dec 1, 2026'
    />
   
    <Paragraph> 
      
      <p className='text-white'> &lt;shoutout to Amaan for funding this post and Arjun for actually reviewing and fixing my code!&gt;</p>
      <p>what is machine learning right?</p>
      Machine learning is nothing but an algorithm that learns patterns from data and uses those learned patterns to predict your shit.
And an algorithm that has already learned patterns from data is called a model.<br/>formal definition of machine learning
 is the field of study that gives computers the ability to learn without being explicitly programmed.<br/>
<Line/>
<p>How does machine learning actually work? Well, it follows steps:</p>
<ol>
  <li><strong>Data collection:</strong> Collect examples from the real world.</li>
  <li><strong>Data preprocessing:</strong> Clean missing values, duplicates, inconsistent data, etc.</li>
  <li><strong>Feature selection/engineering:</strong> Choose or create useful input variables.</li>
  <li><strong>Model selection:</strong> Choose an appropriate ML algorithm.</li>
  <li><strong>Model training:</strong> The algorithm learns patterns from training data.</li>
  <li><strong>Model evaluation:</strong> Measures performance on unseen data.</li>
  <li><strong>Prediction/deployment:</strong> Use the trained model on new observations.</li>
  <Imagie src={brick} alt='coal_mine'></Imagie>
</ol>


<Line/>
<p>types of machine learning </p>
 <p>supervised learning</p>
 <p>unsupervised learning</p>
 <p>semisupervised learning</p>
 <p>reinforcement learning</p>
 <a className='text-blue-400' href="https://youtu.be/E0Hmnixke2g">https://youtu.be/E0Hmnixke2g</a>
 <Line/>
 <h1>First thing first</h1>
 <ul>Sudo apt install Maths 
  <Imagie src={Cat} alt='cat' />
 <li>1.linear algebra: vectors matrices and dot products</li>
 <li>2.statistics mean, variances and standard deviation</li>
 <li>3.probability and conditional probability</li>
 <li>4.probability distribution</li>
 <li>5.correlation and covariances</li>
 <li>6.derivatives and partial derivatives</li>
</ul>
<Line/>


This post only gonna cover the pure classical machine learning topics and models. No deep learning frameworks like pytorch or tensorflow and no MLOps/cloud platforms.. will definately gonna conver them all later
<Imagie src={laugh_tongue_patrick} alt="patrick" />
<ol>
  <li><strong>Data collection:</strong> <span>pandas, NumPy</span> — Collect examples from the real world.</li>
  <li><strong>Data preprocessing:</strong> <span>pandas, NumPy, scikit-learn</span> — Clean missing values, duplicates, inconsistent data, etc.</li>
  <li><strong>Feature selection/engineering:</strong> <span>pandas, NumPy, scikit-learn, SciPy</span> — Choose or create useful input variables.</li>
  <li><strong>Model selection:</strong> <span>scikit-learn</span> — Choose an appropriate ML algorithm.</li>
  <li><strong>Model training:</strong> <span>scikit-learn, NumPy</span> — The algorithm learns patterns from training data.</li>
  <li><strong>Model evaluation:</strong> <span>scikit-learn, SciPy, Matplotlib, Seaborn</span> — Measures performance on unseen data.</li>
  <li><strong>Prediction/deployment:</strong> <span>scikit-learn, NumPy, pandas</span> — Use the trained model on new observations.</li>
</ol>

<Line/>

<ol> 
<Imagie src={lebron} alt='dog-sigma'/>
  <li>Pandas 1.<a className='text-blue-500' href='https://www.youtube.com/watch?v=VXtjG_GzO7Q'>BroCode </a> 2.<a className='text-blue-500' href='https://youtu.be/2uvysYbKdjM'>Keith galli</a></li>
  <li>NumPy 1.<a className='text-blue-500' href='https://www.youtube.com/watch?v=VXU4LSAQDSc'>BroCode</a> 2.<a className='text-blue-500' href='https://youtu.be/GB9ByFAIAH4'>Keith galli</a></li>
  <li>SciPy</li>
  <li>Seaborn 1.<a className='text-blue-500' href='https://youtu.be/rLVCSmtoA7U'>NeuralNine</a> 2.<a className='text-blue-500' href='https://youtu.be/3Xc3CA655Y4'>mr p solver</a></li>
  <li>Matplotlib 1.<a className='text-blue-500' href='https://youtu.be/c9vhHUGdav0'>BroCode</a> 2.<a className='text-blue-500' href='https://youtu.be/3Xc3CA655Y4'>Keith galli</a></li>
  <li>scikit-learn </li>
  </ol>


 <Line />
<h1>Overview</h1>
<ol>
  <li>What excatly are labels</li>
  <li>Independent and dependent variables</li>
  <li>Samples, features and datasets</li>
  <li>Different types of features</li>
  <li>Single feature vs multiple feature datasets</li>
  <li>Train test split</li>
  <Imagie src={cat_think} alt='cat-think'/>
  <a className='text-blue-500' href="https://colab.research.google.com/drive/1vWTPdb7WX8q6CBQxdpoWonv0Zohl2FXm?usp=sharing">Features_labels_samples_types_of_feature_singlefeature_muliplefeature.ipynb</a>
  <li>and</li>
  <a className='text-blue-500' href="https://colab.research.google.com/drive/1-Nx-7CQqNzzHcDu81HMVvI47JX0Sbzhr?usp=sharing">Train_test.ipynb</a>


</ol>
<Line></Line>
<h1>Now before jumping into the types of machine learning and models we should first understand the data preprocessing and feature engineering </h1>
<ol>
  <Imagie src={season2_ep10} alt='gif'/>
  Preprocessing involves
  <li>1.missing value handling</li>
  <li>2.duplicate data handling</li>
  <li>3.outlier detection</li><a className='text-blue-500' href='https://colab.research.google.com/drive/1gmPxYsqK0U1p7AHRJoIseuG_QeQyWpGh?usp=sharing'>missing_duplicate_outlier.ipynb</a>
  <li>4.encoding categorical variables</li>
  <a className='text-blue-500' href='https://colab.research.google.com/drive/1iJ9dQdpTdppV9sILvrrbjcwtK4sm_0Ao?usp=sharing'>Encoding.ipynb</a>
  <li>5.features scaling: normalization and standardization</li><a className='text-blue-500' href='https://colab.research.google.com/drive/1ElQ2CG5Rh_z6O5VI7WIEKfXNFD2KQnFN?usp=sharing'>Featurescaling.ipynb</a>
  <li>6.handling imbalanced datasets</li>
  <a className='text-blue-500' href='https://colab.research.google.com/drive/1jlBWLKL8ot5wTd-5XRSIuqEFkqxoAqwG?usp=sharing'>Handlingimbalanced.ipynb</a>
  <li>7.explorating data analysis</li>
   <a className='text-blue-500' href='https://colab.research.google.com/drive/1tAv7TDUS0AQ0fb00PZdjRXOX_gw3o-ZD?usp=sharing'>FeatureSelection.ipynb</a>
   <li>8. dimensionality reducion</li>
   <a className='text-blue-500' href="https://colab.research.google.com/drive/1OECdNtjyDHoVj6mHJwFkNnkK8zr4VF8Z?usp=sharing">PrincipleComponentAnalysis.ipynb</a>
</ol>


 <Line/>
okay but wait.. this is the last thing to understand before jumping to types of ml 
<ol> 
  <li>Training, validation and testing datasets</li>
  <li>Bias varaince tradeoff</li>
  <li>Overfitting and underfitting</li>
  <li>Generalization</li>
  <li>Data leakage</li>
  <Imagie src={angry_speed} alt='angry-speed'/>
</ol>
<Line />
<h1 className='text-white'> Supervised learning</h1>
<ol>regression
  <li>simple linear regression</li>
  <li>multiple linear regression</li>
  <li>ridge regression</li>
  <li>lasso regression</li>
  <li>elastic net regression</li>
  <li>decision tree regression</li>
  <li>random forest regression</li>
  <li>support vector regression</li>
  <li>knn regression</li>
  <li>gradient boosting regression</li>
  <li>xgboost, lightGBM, catBoost</li>
</ol>
<ol> <h1 className='text-white'>classification</h1>
  <li>logistic regression</li>
  <li>k-nearest neighbors</li>
  <li>naive bayes</li>
  <li>decision tree classifier</li>
  <li>random forest classifier</li>
  <li>support vector machine</li>
</ol>
<Line></Line>
<ol><h1>Model evalution and optimization</h1>
  <li>regression metrics</li>
  <li>classification reduction</li>
  <li>optimization</li>
</ol>

<Line></Line>
<h1>Unsupervised learning</h1>
<ol>
  <li>kmeans</li>
  <li>hierarchical clustering</li>
  <li>DBSCAN</li>
</ol>
<Line/>
</Paragraph>
    </>
  )
}

export default Machinelearning