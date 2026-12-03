import Paragraph from '../../src/components/Paragarph';
import Title from '../../src/components/Title';


function Redact() {
  return (
    <>
      <Title
        title="Building an Automated Image Redaction System with python"
        date="November 30, 2026"
      />
      <Paragraph>
      So basically, I was done with manually editing screenshots and images in Paint.
      You know the drill:

Take a screenshot.
Open it in Paint.
Find the important information.
Manually blur or cover it.
Save the image.
Repeat the same shit again.
And honestly, I was getting tired of doing that.

I wanted something where I could just give my image to a program, tell it what information I wanted to hide, and let the computer handle the rest.

Then I found out that one of my friends had built an entire project around a similar idea. Bro was out here vibe-coding an entire project in college. Fucking genius, for real.

So naturally, I went through his code, understood the basic workflow, and got some inspiration for my own implementation.
      </Paragraph>
      <Paragraph> <p>The idea was pretty straightforward:</p>

Read the image.
Use an OCR engine to extract the text.
Get the extracted text along with its coordinates (where exactly the text is located in the image).
Identify the sensitive information we want to hide.
Use those coordinates to blur or cover the corresponding region.
Save the updated image.
<p>And eventually, expose everything through an API endpoint so we can upload an image and download the redacted version.</p>
<p>Pretty straightforward, right?</p>
Also, the entire project is going to be built using Python.

Why Python? Because the ecosystem is absolutely stacked. We have thousands of open-source libraries for image processing, machine learning, NLP, and backend development.

So why reinvent the wheel?

Let's use what the community has 
</Paragraph>
<Paragraph><h1 className='text-pink-500'>Understanding the tech stack</h1>
<p>Before jumping into the code, let's understand what we're actually using and why.</p>
<h1 className='text-white'>OCR: Why do we need it?</h1>
OCR stands for Optical Character Recognition.

Basically, it allows a computer to extract readable text from an image.

For example, imagine we have a screenshot containing:

Name: John Doe
Email: john@gmail.com
Phone: 9876543210
A normal image-processing library can read the image pixels, but it doesn't automatically understand that those pixels represent an email address or phone number.

That's where OCR comes in.

It extracts the text and, importantly, gives us the location of that text inside the image.

We'll be exploring two OCR engines:
<h1 className='text-white'>1. Tesseract OCR</h1>
Tesseract is a lightweight and popular open-source OCR engine.

We'll use it through the pytesseract Python wrapper.
<h1 className='text-white'>2. EasyOCR</h1>
EasyOCR is another OCR library that uses deep learning under the hood.

It is built using PyTorch and supports multiple languages.

It can be particularly useful when dealing with different fonts, image conditions, and complex text.

We'll experiment with both and understand how their outputs differ.

<h1 className='text-white'>OpenCV: Our image-processing toolkit</h1>
OpenCV stands for Open Source Computer Vision Library.

Think of it as the toolkit responsible for actually manipulating our images.

OCR extracts the text, but OpenCV handles the image operations.

Some of the things we can do with OpenCV:

Read and write images.
Resize and crop images.
Convert images into grayscale.
Apply thresholding.
Remove noise.
Blur specific regions.
Draw rectangles over sensitive information.
Detect edges and contours.
Process videos frame by frame.
For our project, OpenCV will mainly handle reading the image, locating the regions we want to redact, applying blur or solid-color masks, and saving the final image.
<h1 className='text-white'>Regex and NLP: Finding sensitive information</h1>
Extracting text is only half the job.

We also need to identify which text should actually be hidden.

Initially, we'll use simple string matching and regular expressions.

For example:

Gmail addresses.
Phone numbers.
Specific names or keywords.
Custom strings supplied by the user.
Later, we'll explore NLP models to identify more complex sensitive information.
</Paragraph>
      

<Paragraph><h1>Setting up the project locally</h1>
First things first, let's create our project directory.
-------------------------------------------------------------------------------
<h1>Now create a virtual environment.</h1>-------------------------------------------------------
<h1>activate it</h1>--------------------------------------------
<h1 className='text-lime-400'> here will be one image come with created directory and activate venv</h1>

<h1 className='text-white'>Installing the required packages</h1>
pip install opencv-python <br/>
pip install pytesseract <br/>
pip install easyocr <br/>
pip install numpy<br/>
pip install pillow <br/>
We'll install additional libraries later when we start building the API and NLP components.<br/>
Important: pytesseract is only a Python wrapper. We also need to install the actual Tesseract OCR executable separately.
</Paragraph>

<Paragraph><h1>Getting familiar with OpenCV(cv2)</h1></Paragraph>
<Paragraph><h1>working with tesseract OCR</h1></Paragraph>
<Paragraph><h1>working with EasyOCR</h1></Paragraph>
<Paragraph> <h1>finally, lets redact some text!</h1></Paragraph>
<Paragraph> <h1>Moving beyond manually supplied strings: Regex and NLP</h1></Paragraph>
<Paragraph><h1>Now lets build last part the API end point only if i know...</h1></Paragraph>
    </>
  );
}

export default Redact;
