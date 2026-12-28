# Deep Learning Roadmap: ML to Advanced AI


---

# Table of Contents
```text
1: Deep Learning Fundamentals
2: CNN — Computer Vision
3: RNN, LSTM and GRU
4: NLP Fundamentals
5: Attention Mechanism
6: Transformers
7: LLMs and Generative AI
8: Other Deep Learning Architectures
```

**Goal:** Become capable of building, training, fine-tuning, evaluating, and deploying deep learning and AI applications.

---

# Phase 1: Deep Learning Fundamentals

## 1. Neural Network Fundamentals

- Biological neuron vs artificial neuron
- Perceptron
- Multi-Layer Perceptron (MLP)
- Weights and biases
- Forward propagation
- Activation functions
- Loss functions
- Backpropagation
- Computational graphsnpm 
- Chain rule
- Gradient descent
- Mini-batch training


## 2. Activation Functions

- Sigmoid
- Tanh
- ReLU
- Leaky ReLU
- GELU
- Softmax

## 3. Loss Functions

- Mean Squared Error (MSE)
- Mean Absolute Error (MAE)
- Binary Cross Entropy
- Categorical Cross Entropy

## 4. Optimization Algorithms

- SGD
- Momentum
- RMSprop
- Adam
- AdamW
- Learning rate scheduling

## 5. Other Important Concepts

- Weight initialization
- Dropout
- Batch Normalization
- Layer Normalization
- Overfitting and regularization
- Vanishing and exploding gradients

[Neural Network](/scat/deeplearning/neuralnetworks)

[backpropagation with simple code](/scat/deeplearning/bb_code)

[Neural network from scratch]

## 6. Libraries to Learn

### PyTorch — Priority 1
[pyTorch explained](/scat/deeplearning/pytorch)

Your primary deep learning framework.

- Tensors
- Autograd
- nn.Module
- Optimizers
- DataLoader
- Custom training loops

Resource: https://pytorch.org/tutorials/

### TensorBoard

Visualize:
- Loss
- Accuracy
- Computation graphs
- Training metrics

Resource: https://www.tensorflow.org/tensorboard

### Weights & Biases

Track:
- Experiments
- Hyperparameters
- Model performance
- Training metrics

Resource: https://wandb.ai/

## 7. What to Implement

- Perceptron using NumPy
- Neural network from scratch using NumPy
- Neural network using PyTorch
- MNIST handwritten digit classifier

**Important:** Implement backpropagation manually at least once. After that, use PyTorch autograd.

---

# Phase 2: CNN — Computer Vision

**Duration:** 3–4 weeks

## 1. Topics to Learn

- Image tensors and channels
- Convolution
- Filters and kernels
- Stride and padding
- Feature maps
- Pooling
- Max pooling and average pooling
- Receptive fields
- Flattening
- CNN architecture
- Data augmentation
- Transfer learning
- Fine-tuning

[CNN](/scat/deeplearning/cnn)

## 2. CNN Architectures to Study

Learn in this order:
```
| Architecture | Main Concept |
|---|---|
| LeNet | Basic CNN |
| AlexNet | Deep CNN |
| VGG | Stacked convolutions |
| GoogLeNet | Inception modules |
| ResNet | Residual connections |
| DenseNet | Dense connections |
| MobileNet | Efficient CNN |
| EfficientNet | Compound scaling |
```
## 3. Libraries

- **PyTorch:** Model implementation and training.
- **Torchvision:** Image datasets, transforms and pretrained models.
- **OpenCV:** Image processing.
- **Albumentations:** Image augmentation.

Resources:

- https://pytorch.org/vision/
- https://opencv.org/
- https://albumentations.ai/

## 4. Projects

- Cat vs Dog Classification
- Plant Disease Detection
- ResNet-based Image Classification
- Object Detection using YOLO
- Image Segmentation using U-Net

---

# Phase 3: RNN, LSTM and GRU

**Duration:** 2–3 weeks

## 1. RNN

- Sequential data
- Hidden states
- Recurrent connections
- Unrolling through time
- Backpropagation Through Time (BPTT)
- Vanishing gradients
- Exploding gradients

## 2. LSTM

- Cell state
- Hidden state
- Forget gate
- Input gate
- Candidate cell state
- Output gate
- Gradient flow

## 3. GRU

- Reset gate
- Update gate
- Hidden state
- GRU vs LSTM

## 4. Advanced Sequence Models

- Bidirectional RNN
- Bidirectional LSTM
- Stacked LSTM
- Encoder-decoder
- Sequence-to-sequence
- Teacher forcing
- Attention-based seq2seq

## 5. Libraries

- PyTorch (`torch.nn.RNN`, `torch.nn.LSTM`, `torch.nn.GRU`)
- Torchmetrics for evaluation

## 6. Projects

- Text Generation using LSTM
- Sentiment Analysis using LSTM
- Time-Series Forecasting
- Sequence-to-Sequence Machine Translation

---

# Phase 4: NLP Fundamentals

**Duration:** 2–3 weeks

Before Transformers, understand how text becomes numerical data.

## 1. Text Preprocessing

- Tokenization
- Stemming
- Lemmatization
- Stopwords
- N-grams
- Bag of Words
- TF-IDF

## 2. Word Representations

- One-hot encoding
- Word embeddings
- Word2Vec
- CBOW
- Skip-gram
- GloVe
- FastText
- Cosine similarity

## 3. NLP Tasks

- Text Classification
- Sentiment Analysis
- Named Entity Recognition (NER)
- Part-of-Speech (POS) Tagging
- Text Summarization
- Machine Translation
- Language Modeling

## 4. Libraries
```
| Library | Purpose |
|---|---|
| NLTK | NLP fundamentals |
| spaCy | Practical NLP pipelines |
| Gensim | Word2Vec and topic modeling |
| Hugging Face Tokenizers | Fast tokenization |
| PyTorch | Building NLP models |
```
Resources:

- https://www.nltk.org/
- https://spacy.io/
- https://radimrehurek.com/gensim/
- https://huggingface.co/docs/tokenizers/

## 5. Projects

- Spam Classifier
- Sentiment Classifier
- NER Model
- Text Classification using Word2Vec Embeddings

---

# Phase 5: Attention Mechanism

**Duration:** 1–2 weeks

This is the bridge to Transformers.

## 1. Topics

- Encoder-decoder architecture
- Sequence-to-sequence models
- Attention mechanism
- Query, Key and Value
- Attention scores
- Softmax
- Weighted sum
- Additive attention
- Multiplicative attention
- Self-attention
- Scaled dot-product attention

## 2. Practical Implementation

Implement attention yourself using NumPy.

Understand:

- How Query, Key and Value are generated
- How attention scores are calculated
- Why softmax is applied
- How attention weights are calculated
- How weighted values produce the output

**Important:** Understand the mathematics instead of memorizing the formulas.

---

# Phase 6: Transformers

**Duration:** 3–4 weeks

This is one of the most important phases.

## 1. Core Architecture

- Transformer architecture
- Token embeddings
- Positional encoding
- Self-attention
- Multi-head attention
- Query, Key, Value projections
- Feed-forward networks
- Residual connections
- Layer normalization
- Encoder
- Decoder
- Masked attention
- Cross-attention

## 2. Transformer Variants
```
| Model | Architecture |
|---|---|
| BERT | Encoder-only |
| GPT | Decoder-only |
| T5 | Encoder-decoder |
| RoBERTa | Encoder-only |
| DistilBERT | Compressed encoder |
| ViT | Vision Transformer |
| CLIP | Vision-language |
```
## 3. Libraries

### Hugging Face Transformers

**Essential**

- Pretrained models
- Tokenizers
- Training
- Inference

https://huggingface.co/docs/transformers/

### Hugging Face Datasets

- Loading datasets
- Processing datasets
- Managing datasets

https://huggingface.co/docs/datasets/

### Sentence Transformers

- Sentence embeddings
- Semantic similarity
- Embedding models

https://www.sbert.net/

## 4. Projects

- Self-Attention from Scratch
- Mini Transformer from Scratch
- Fine-tune BERT for Classification
- Build a Small GPT
- Text Summarization using T5

## 5. Must-Read Research Paper

**Attention Is All You Need**

https://arxiv.org/abs/1706.03762

---

# Phase 7: LLMs and Generative AI

**Duration:** 4–6 weeks

## 1. LLM Fundamentals

- Pretraining
- Next-token prediction
- Causal language modeling
- Tokenization
- Context windows
- Decoding strategies
- Temperature
- Top-k sampling
- Top-p sampling
- KV cache

## 2. Fine-Tuning

- Supervised Fine-Tuning (SFT)
- Instruction tuning
- Reinforcement Learning from Human Feedback (RLHF)
- Direct Preference Optimization (DPO)
- LoRA
- QLoRA
- PEFT
- Quantization

## 3. Retrieval-Augmented Generation (RAG)

- Document loading
- Chunking
- Embeddings
- Vector search
- Vector databases
- Retrieval
- Reranking
- Context construction
- RAG evaluation

## 4. Libraries
```
| Library | Purpose |
|---|---|
| Transformers | Pretrained LLMs |
| PEFT | LoRA and parameter-efficient tuning |
| TRL | SFT, DPO and preference training |
| Accelerate | Distributed and optimized training |
| bitsandbytes | Quantization and low-bit loading |
| LangChain | LLM application orchestration |
| LlamaIndex | Data and RAG workflows |
| FAISS | Vector similarity search |
| Sentence Transformers | Embeddings |
```
## 5. Documentation

- PEFT: https://huggingface.co/docs/peft/
- TRL: https://huggingface.co/docs/trl/
- Accelerate: https://huggingface.co/docs/accelerate/
- FAISS: https://faiss.ai/
- LlamaIndex: https://docs.llamaindex.ai/
- LangChain: https://python.langchain.com/

## 6. Projects

- Fine-tune an Open-Source LLM using LoRA
- Build a PDF RAG Chatbot
- Build a Domain-Specific Assistant
- Build a Semantic Search Engine
- Build a Small GPT from Scratch

---

# Phase 8: Other Deep Learning Architectures

These are separate branches. You don't need to master them before learning LLMs.

## 1. GANs (Generative Adversarial Networks)

- Generator and discriminator
- DCGAN
- Conditional GAN
- StyleGAN

## 2. Autoencoders and VAEs

- Encoder and decoder
- Latent space
- Reconstruction loss
- Variational inference

## 3. Diffusion Models

- Forward diffusion
- Noise schedules
- Reverse diffusion
- DDPM
- Stable Diffusion

## 4. Deep Reinforcement Learning

- DQN
- Policy gradients
- Actor-Critic
- PPO

## 5. Libraries to Explore

- Diffusers: https://huggingface.co/docs/diffusers/
- Stable-Baselines3: https://stable-baselines3.readthedocs.io/
- PyTorch: https://pytorch.org/

---

# Complete Library Stack

This is the complete library collection to build your AI toolkit.

You already know:

- NumPy
- Pandas
- Matplotlib
- Seaborn
- Scikit-learn

Here is what to add.

## 1. Core Deep Learning
```
| Library | Priority |
|---|---|
| PyTorch | Must Learn |
| Torchvision | Must Learn |
| TensorBoard | Learn |
| Weights & Biases | Learn |
```
## 2. Computer Vision

- OpenCV
- Albumentations
- Torchvision
- Ultralytics (YOLO)

## 3. NLP

- NLTK
- spaCy
- Gensim
- Hugging Face Tokenizers

## 4. Transformers and LLMs

- Hugging Face Transformers
- Hugging Face Datasets
- Sentence Transformers
- PEFT
- TRL
- Accelerate
- bitsandbytes

## 5. RAG and LLM Applications

- FAISS
- LangChain
- LlamaIndex
- Chroma or Qdrant

## 6. Deployment and MLOps

- FastAPI
- Docker
- MLflow
- ONNX Runtime

---

# TensorFlow vs PyTorch

My recommendation:
````
| Framework | Recommendation |
|---|---|
| PyTorch | Learn deeply |
| TensorFlow | Optional |
| Keras | Learn basics if needed |
| JAX | Advanced, optional |
````
Don't divide your time between PyTorch and TensorFlow initially.

Learn one framework properly.

PyTorch will help you understand:

- Tensors
- Autograd
- Neural network modules
- Training loops
- Custom architectures

---

# First 30 Days Study Plan

Here's exactly how to start.
```
| Week | What to Learn | Practical Work |
|---|---|---|
| Week 1 | PyTorch tensors, autograd, ANN | Implement perceptron |
| Week 2 | Forward/backprop, activation, loss | ANN from NumPy |
| Week 3 | PyTorch training loop, optimizers | MNIST classifier |
| Week 4 | Regularization, normalization, tuning | Improve your classifier |
```
## Week 1: PyTorch and ANN

Learn:
- PyTorch installation
- Tensors
- Tensor operations
- Autograd
- Neural network basics
- Perceptron

Build:
- Perceptron using NumPy
- Simple ANN using PyTorch

## Week 2: Backpropagation

Learn:
- Forward propagation
- Backpropagation
- Chain rule
- Activation functions
- Loss functions
- Gradient descent

Build:
- ANN from scratch using NumPy

## Week 3: Training Neural Networks

Learn:
- PyTorch training loops
- Optimizers
- Batch processing
- DataLoader
- Model evaluation

Build:
- MNIST handwritten digit classifier

## Week 4: Improving Models

Learn:
- Dropout
- Batch Normalization
- Weight initialization
- Regularization
- Learning rate tuning
- Overfitting and underfitting

Build:
- Improve your MNIST classifier
- Experiment with different optimizers
- Compare model performance

---

# Final Goal

At the end of the first four weeks, you should be able to:

- Understand neural network fundamentals.
- Explain forward and backward propagation.
- Implement a basic neural network using NumPy.
- Build and train neural networks using PyTorch.
- Understand loss functions and optimizers.
- Train and evaluate an MNIST classifier.
- Identify and reduce overfitting.

After completing the entire roadmap, aim to become capable of:

- Building deep learning models from scratch.
- Developing computer vision applications.
- Working with sequential and NLP models.
- Understanding and implementing Transformers.
- Fine-tuning open-source LLMs.
- Building RAG-based AI applications.
- Exploring generative AI architectures.
- Deploying AI applications using FastAPI and Docker.
- Tracking experiments and managing ML workflows.

---

# Learning Strategy

1. Understand the theory before jumping into implementation.
2. Implement important algorithms from scratch at least once.
3. Use PyTorch for practical deep learning.
4. Build projects after completing each major phase.
5. Read research papers when studying advanced architectures.
6. Maintain a GitHub repository for all projects.
7. Document experiments and model performance.
8. Focus on understanding rather than memorizing.

**Golden Rule:** Learn → Implement → Experiment → Build Projects → Deploy.

Your target is not just to understand Deep Learning. Your target is to build real-world AI systems.
